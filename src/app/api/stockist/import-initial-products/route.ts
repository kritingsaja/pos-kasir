import { NextRequest, NextResponse } from 'next/server';
import { ensurePlatformSchema, getPlatformDb, getBusinessDatabase } from '@/lib/platform-db';
import { stockistInitialProducts } from '@/lib/stockist-initial-products';

export async function POST(request: NextRequest) {
  try {
    if (request.headers.get('x-user-role') !== 'Admin') {
      return NextResponse.json({ success: false, error: 'Hanya Admin yang dapat menjalankan impor ini.' }, { status: 403 });
    }

    const businessId = request.headers.get('x-business-id');
    if (!businessId) {
      return NextResponse.json({ success: false, error: 'Impor hanya tersedia untuk akun bisnis stockist terdaftar.' }, { status: 403 });
    }

    await ensurePlatformSchema();
    const platform = getPlatformDb();
    const business = await platform.execute({
      sql: 'SELECT id, business_type, status FROM platform_businesses WHERE id = ? LIMIT 1',
      args: [businessId],
    });
    const record = business.rows[0] as { business_type?: string; status?: string } | undefined;
    if (!record || record.business_type !== 'stockist') {
      return NextResponse.json({ success: false, error: 'Ditolak: database ini bukan bisnis stockist. Tidak ada data yang diubah.' }, { status: 403 });
    }
    if (record.status !== 'active') {
      return NextResponse.json({ success: false, error: 'Bisnis sedang tidak aktif.' }, { status: 403 });
    }

    const db = await getBusinessDatabase(businessId);
    const tx = await db.transaction('write');
    let inserted = 0;
    let skipped = 0;
    try {
      for (const product of stockistInitialProducts) {
        const result = await tx.execute({
          sql: `INSERT INTO products (kode_barang, nama_barang, harga_jual, harga_beli, diskon, tipe_diskon, kategori, stok)
                VALUES (?, ?, ?, ?, 0, 1, ?, ?)
                ON CONFLICT(kode_barang) DO NOTHING`,
          args: [product.kode_barang, product.nama_barang, product.harga_jual, product.harga_beli, product.kategori, product.stok],
        });
        if (result.rowsAffected > 0) inserted += 1;
        else skipped += 1;
      }
      await tx.commit();
    } catch (error) {
      await tx.rollback();
      throw error;
    }

    return NextResponse.json({
      success: true,
      message: 'Impor produk stockist selesai.',
      data: { total: stockistInitialProducts.length, inserted, skipped },
    });
  } catch (error) {
    console.error('Stockist initial product import failed:', error);
    return NextResponse.json({ success: false, error: 'Impor gagal. Periksa konfigurasi database stockist.' }, { status: 500 });
  }
}
