'use client';

import { useState } from 'react';

type ImportResult = { total: number; inserted: number; skipped: number };

export default function StockistImportPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [error, setError] = useState('');

  async function runImport() {
    if (!window.confirm('Impor 27 produk awal ke database stockist ini? Produk dengan kode yang sudah ada akan dilewati dan tidak ditimpa.')) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const response = await fetch('/api/stockist/import-initial-products', { method: 'POST' });
      const body = await response.json();
      if (!response.ok || !body.success) throw new Error(body.error || 'Impor gagal.');
      setResult(body.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat impor.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px' }}>
      <p style={{ color: '#8b735e', fontWeight: 700, fontSize: 12, letterSpacing: 1 }}>STOCKIST · DATA AWAL</p>
      <h1 style={{ fontSize: 28, fontWeight: 800, margin: '8px 0' }}>Impor 27 Produk Awal</h1>
      <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
        Memasukkan produk yang sudah dipilih dari daftar SKU awal, termasuk stok, harga beli, dan harga jual.
        Impor hanya berjalan pada database bisnis bertipe stockist.
      </p>
      <div style={{ border: '1px solid var(--border-color)', borderRadius: 12, padding: 18, margin: '22px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
          <div><div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Jumlah SKU</div><strong style={{ fontSize: 24 }}>27</strong></div>
          <div><div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Total stok awal</div><strong style={{ fontSize: 24 }}>390 unit</strong></div>
          <div><div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Estimasi modal</div><strong style={{ fontSize: 20 }}>Rp13.175.470</strong></div>
          <div><div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Potensi omzet</div><strong style={{ fontSize: 20 }}>Rp16.146.500</strong></div>
        </div>
      </div>
      <button type="button" onClick={runImport} disabled={loading} style={{ border: 0, borderRadius: 9, padding: '12px 18px', background: loading ? '#999' : '#76583d', color: '#fff', fontWeight: 700, cursor: loading ? 'wait' : 'pointer' }}>
        {loading ? 'Mengimpor...' : 'Impor 27 Produk ke Stockist'}
      </button>
      {error && <p role="alert" style={{ color: '#c0392b', marginTop: 16 }}>{error}</p>}
      {result && <div role="status" style={{ marginTop: 18, padding: 16, border: '1px solid var(--border-color)', borderRadius: 10 }}>
        <strong>Impor selesai</strong>
        <p style={{ margin: '8px 0 0' }}>Berhasil ditambahkan: {result.inserted} produk</p>
        <p style={{ margin: '4px 0 0' }}>Dilewati karena kode sudah ada: {result.skipped} produk</p>
        <p style={{ margin: '4px 0 0' }}>Total diproses: {result.total} SKU</p>
        <a href="/produk" style={{ display: 'inline-block', marginTop: 12, color: 'var(--primary)', fontWeight: 700 }}>Buka Data Produk →</a>
      </div>}
      <p style={{ color: 'var(--text-muted)', fontSize: 12, lineHeight: 1.6, marginTop: 22 }}>
        Pengamanan: endpoint memeriksa tipe bisnis dari database platform dan menolak selain stockist. Produk dengan kode STK yang sudah ada tidak akan ditimpa.
      </p>
    </main>
  );
}
