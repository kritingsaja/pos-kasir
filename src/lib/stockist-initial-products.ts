export interface StockistInitialProduct {
  kode_barang: string;
  nama_barang: string;
  harga_beli: number;
  harga_jual: number;
  stok: number;
  kategori: string;
}

export const stockistInitialProducts: StockistInitialProduct[] = [
  { kode_barang: 'STK-0001', nama_barang: 'Krimer Santos Orange 1 kg', harga_beli: 41860, harga_jual: 50000, stok: 125, kategori: 'Produk' },
  { kode_barang: 'STK-0002', nama_barang: 'Vietnam Drip Stainless 180 ml', harga_beli: 21332, harga_jual: 26800, stok: 5, kategori: 'Produk' },
  { kode_barang: 'STK-0003', nama_barang: 'Kertas Filter V60 Size 01 Coklat', harga_beli: 19063, harga_jual: 25900, stok: 10, kategori: 'Produk' },
  { kode_barang: 'STK-0004', nama_barang: 'Khmer Cocktail Shaker 500 ml', harga_beli: 22815, harga_jual: 30400, stok: 6, kategori: 'Produk' },
  { kode_barang: 'STK-0005', nama_barang: 'Puck Screen 58 mm SUS304', harga_beli: 16417, harga_jual: 25300, stok: 2, kategori: 'Produk' },
  { kode_barang: 'STK-0006', nama_barang: 'GIANXI Coffee Server 600 ml', harga_beli: 32907, harga_jual: 39600, stok: 6, kategori: 'Produk' },
  { kode_barang: 'STK-0007', nama_barang: 'GIANXI Coffee Server 360 ml', harga_beli: 30938, harga_jual: 38400, stok: 3, kategori: 'Produk' },
  { kode_barang: 'STK-0008', nama_barang: 'One Two Cups V60 Dripper Grey', harga_beli: 29707, harga_jual: 36100, stok: 5, kategori: 'Produk' },
  { kode_barang: 'STK-0009', nama_barang: 'One Two Cups V60 Dripper Hitam', harga_beli: 34794, harga_jual: 41700, stok: 5, kategori: 'Produk' },
  { kode_barang: 'STK-0010', nama_barang: 'One Two Cups French Press 350 ml', harga_beli: 30069, harga_jual: 39900, stok: 3, kategori: 'Produk' },
  { kode_barang: 'STK-0011', nama_barang: 'KPACK Gusset 1000g', harga_beli: 925, harga_jual: 1100, stok: 100, kategori: 'Produk' },
  { kode_barang: 'STK-0012', nama_barang: 'One Two Cups Filter Moka Pot 56 mm', harga_beli: 9783, harga_jual: 15000, stok: 15, kategori: 'Produk' },
  { kode_barang: 'STK-0013', nama_barang: 'One Two Cups Pitcher 250 ml', harga_beli: 71926, harga_jual: 88500, stok: 3, kategori: 'Produk' },
  { kode_barang: 'STK-0014', nama_barang: 'QUELLE Timbangan Kopi Digital USB-C', harga_beli: 76099, harga_jual: 99500, stok: 5, kategori: 'Produk' },
  { kode_barang: 'STK-0015', nama_barang: 'OMUGI Fruit Jam Mango 1,2 kg', harga_beli: 70478, harga_jual: 84000, stok: 2, kategori: 'Produk' },
  { kode_barang: 'STK-0016', nama_barang: 'OMUGI Fruit Jam Strawberry 1,2 kg', harga_beli: 70477, harga_jual: 84000, stok: 10, kategori: 'Produk' },
  { kode_barang: 'STK-0017', nama_barang: 'OMUGI Fruit Jam Yellow Peach 1,2 kg', harga_beli: 70477, harga_jual: 84000, stok: 2, kategori: 'Produk' },
  { kode_barang: 'STK-0018', nama_barang: 'OMUGI Fruit Jam Kiwi 1,2 kg', harga_beli: 70477, harga_jual: 84000, stok: 5, kategori: 'Produk' },
  { kode_barang: 'STK-0019', nama_barang: 'One Two Cups V60 Filter Paper 100 pcs', harga_beli: 22353, harga_jual: 26900, stok: 10, kategori: 'Produk' },
  { kode_barang: 'STK-0020', nama_barang: 'One Two Cups Moka Pot 150 ml Hitam', harga_beli: 89987, harga_jual: 115000, stok: 2, kategori: 'Produk' },
  { kode_barang: 'STK-0021', nama_barang: 'One Two Cups Moka Pot 150 ml Silver', harga_beli: 84410, harga_jual: 110000, stok: 2, kategori: 'Produk' },
  { kode_barang: 'STK-0022', nama_barang: 'One Two Cups Moka Pot 300 ml Silver', harga_beli: 105151, harga_jual: 135000, stok: 2, kategori: 'Produk' },
  { kode_barang: 'STK-0023', nama_barang: 'Espresso Cup Bar Mat Rubber', harga_beli: 38415, harga_jual: 50000, stok: 5, kategori: 'Produk' },
  { kode_barang: 'STK-0024', nama_barang: 'V60 Coffee Dripper Glass Switch Valve', harga_beli: 85926, harga_jual: 105000, stok: 4, kategori: 'Produk' },
  { kode_barang: 'STK-0025', nama_barang: 'Bendico Bulk Powder XD 1 kg', harga_beli: 200000, harga_jual: 240000, stok: 5, kategori: 'Produk' },
  { kode_barang: 'STK-0026', nama_barang: 'Chatramue Thai Black Tea 400 gr', harga_beli: 48000, harga_jual: 60000, stok: 24, kategori: 'Produk' },
  { kode_barang: 'STK-0027', nama_barang: 'Chatramue Thai Green Tea 400 gr', harga_beli: 47000, harga_jual: 59000, stok: 24, kategori: 'Produk' },
];
