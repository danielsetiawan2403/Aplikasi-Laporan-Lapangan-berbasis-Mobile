import * as SQLite from 'expo-sqlite';

export type KondisiLapangan = 'Aman' | 'Perlu Perbaikan' | 'Bahaya';

export interface LaporanLapangan {
  id: number;
  lokasi: string;
  kondisi: KondisiLapangan;
  deskripsi: string;
  tanggal: string; // disimpan sebagai ISO string
}

// Satu koneksi database dipakai ulang oleh semua fungsi
let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export const getDBConnection = () => {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('laporan_lapangan.db');
  }
  return dbPromise;
};

// Membuat tabel jika belum ada
export const initDatabase = async () => {
  const db = await getDBConnection();
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS laporan (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      lokasi TEXT NOT NULL,
      kondisi TEXT NOT NULL,
      deskripsi TEXT,
      tanggal TEXT NOT NULL
    );
  `);
};

// Format tanggal untuk ditampilkan di layar
export const formatTanggal = (iso: string) => {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// CREATE: tambah laporan baru
export const tambahLaporan = async (
  lokasi: string,
  kondisi: KondisiLapangan,
  deskripsi: string
) => {
  const db = await getDBConnection();
  const tanggal = new Date().toISOString();
  const result = await db.runAsync(
    'INSERT INTO laporan (lokasi, kondisi, deskripsi, tanggal) VALUES (?, ?, ?, ?)',
    [lokasi, kondisi, deskripsi, tanggal]
  );
  return result.lastInsertRowId;
};

// READ: ambil semua laporan (terbaru di atas)
export const ambilSemuaLaporan = async (): Promise<LaporanLapangan[]> => {
  const db = await getDBConnection();
  return await db.getAllAsync<LaporanLapangan>(
    'SELECT * FROM laporan ORDER BY id DESC'
  );
};

// UPDATE: ubah laporan yang sudah ada
export const updateLaporan = async (
  id: number,
  lokasi: string,
  kondisi: KondisiLapangan,
  deskripsi: string
) => {
  const db = await getDBConnection();
  await db.runAsync(
    'UPDATE laporan SET lokasi = ?, kondisi = ?, deskripsi = ? WHERE id = ?',
    [lokasi, kondisi, deskripsi, id]
  );
};

// DELETE: hapus laporan berdasarkan ID
export const hapusLaporan = async (id: number) => {
  const db = await getDBConnection();
  await db.runAsync('DELETE FROM laporan WHERE id = ?', [id]);
};
