import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import * as XLSX from 'xlsx';

function normalizeHeader(value: unknown) {
    return String(value ?? '').toLowerCase().replace(/[\\s_]+/g, '').replace(/[^a-z0-9]/g, '');
}

function toNumber(value: unknown, fallback = 0): number {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    const cleaned = String(value ?? '').trim().replace(/[Rp\\s]/gi, '').replace(/\\.(?=\\d{3}(?:\\D|$))/g, '').replace(',', '.');
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : fallback;
}

function normalizeDiscountType(value: unknown): number {
    const text = String(value ?? '').trim().toLowerCase();
    if (text === '2' || text === '%' || text.includes('persen') || text.includes('percent')) return 2;
    return 1;
}

function normalizeCategory(str: string) {
    if (!str) return '';
    const s = str.trim().toLowerCase();
    return s.charAt(0).toUpperCase() + s.slice(1);
}

// Handle Excel (.xlsx/.xls) upload
export async function POST(request: Request) {
    try {
        const contentType = request.headers.get('content-type') || '';

        let products: any[] = [];
        let categories: any[] = [];

        if (contentType.includes('multipart/form-data')) {
            // Excel file upload
            const formData = await request.formData();
            const file = formData.get('file') as File | null;
            const unlimitedStock = formData.get('unlimited_stock') === '1';

            if (!file) {
                return NextResponse.json({ success: false, error: 'Tidak ada file yang diupload' }, { status: 400 });
            }

            const buffer = await file.arrayBuffer();
            const workbook = XLSX.read(buffer, { type: 'array' });

            // Read sheet "Produk" or first sheet
            const sheetName = workbook.SheetNames.find(name => normalizeHeader(name) === 'produk')
                || workbook.SheetNames[0];

            const sheet = workbook.Sheets[sheetName];
            const rows: any[] = XLSX.utils.sheet_to_json(sheet);

            products = rows.map((row: any, index: number) => {
                const normalizedRow: Record<string, unknown> = {};
                for (const key of Object.keys(row)) normalizedRow[normalizeHeader(key)] = row[key];

                const kode_barang = String(normalizedRow['kodebarang'] ?? '').trim();
                const nama_barang = String(normalizedRow['namabarang'] ?? '').trim();
                const harga_jual = toNumber(normalizedRow['hargajual'], NaN);
                const harga_beli = toNumber(normalizedRow['hargabeli'] ?? normalizedRow['modal'], 0);
                const diskon = toNumber(normalizedRow['diskon'], 0);
                const tipe_diskon = normalizeDiscountType(normalizedRow['tipediskon']);
                const kategori = normalizeCategory(String(normalizedRow['kategori'] ?? ''));
                const stok = unlimitedStock ? 999999 : toNumber(normalizedRow['stok'], 0);

                if (!kode_barang && !nama_barang) return null;
                if (!kode_barang || !nama_barang || !Number.isFinite(harga_jual) || harga_jual < 0 ||
                    harga_beli < 0 || diskon < 0 || stok < 0) {
                    throw new Error(`Data produk baris ${index + 2} tidak valid. Periksa kode, nama, harga jual, harga beli, diskon, dan stok.`);
                }
                return { kode_barang, nama_barang, harga_jual, harga_beli, diskon, tipe_diskon, kategori, stok };
            }).filter((p): p is NonNullable<typeof p> => p !== null);

            if (products.length === 0) {
                return NextResponse.json({ success: false, error: 'Tidak ada baris produk valid pada sheet Produk' }, { status: 400 });
            }

            // Sheet kategori bersifat opsional; kategori pada baris produk juga otomatis didaftarkan.
            const categorySheetName = workbook.SheetNames.find(name => normalizeHeader(name) === 'kategori');
            if (categorySheetName) {
                const catRows: any[] = XLSX.utils.sheet_to_json(workbook.Sheets[categorySheetName]);
                categories = catRows.map((row: any) => {
                    const nameKey = Object.keys(row).find(key => normalizeHeader(key) === 'nama');
                    return { nama: normalizeCategory(String(nameKey ? row[nameKey] : '')) };
                }).filter(c => c.nama);
            }
            const uniqueCats = new Set<string>();
            products.forEach(p => { if (p.kategori) uniqueCats.add(p.kategori); });
            uniqueCats.forEach(name => {
                if (!categories.find(c => c.nama.toLowerCase() === name.toLowerCase())) categories.push({ nama: name });
            });
        } else {
            // JSON body (backward compat)
            const body = await request.json();
            products = body.products || [];
            categories = body.categories || [];
            products = products.map((p: any) => ({
                ...p,
                harga_beli: toNumber(p.harga_beli ?? p.modal, 0),
                harga_jual: toNumber(p.harga_jual, NaN),
                stok: toNumber(p.stok, 0),
                diskon: toNumber(p.diskon, 0),
                tipe_diskon: normalizeDiscountType(p.tipe_diskon),
            }));
        }

        const db = getDb();
        const ops: any[] = [];

        if (categories && Array.isArray(categories)) {
            for (const cat of categories) {
                if (cat.nama) {
                    ops.push({
                        sql: 'INSERT OR IGNORE INTO categories (nama) VALUES (?)',
                        args: [cat.nama]
                    });
                }
            }
        }

        if (products && Array.isArray(products)) {
            for (const prod of products) {
                ops.push({
                    sql: `INSERT INTO products (kode_barang, nama_barang, harga_jual, harga_beli, diskon, tipe_diskon, kategori, stok)
                          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                          ON CONFLICT(kode_barang) DO UPDATE SET
                            nama_barang = excluded.nama_barang,
                            harga_jual = excluded.harga_jual,
                            harga_beli = excluded.harga_beli,
                            diskon = excluded.diskon,
                            tipe_diskon = excluded.tipe_diskon,
                            kategori = excluded.kategori,
                            stok = excluded.stok,
                            aktif = 1,
                            updated_at = datetime('now','localtime')`,
                    args: [
                        prod.kode_barang,
                        prod.nama_barang,
                        prod.harga_jual,
                        prod.harga_beli ?? 0,
                        prod.diskon ?? 0,
                        prod.tipe_diskon ?? 1,
                        prod.kategori ?? '',
                        prod.stok ?? 0
                    ]
                });
            }
        }

        if (ops.length > 0) {
            await db.batch(ops);
        }
        return NextResponse.json({
            success: true,
            message: 'Data berhasil diimport',
            count: products.length
        });
    } catch (error: any) {
        console.error('Import error:', error);
        return NextResponse.json({ success: false, error: 'Gagal mengimport data: ' + error?.message }, { status: 500 });
    }
}
