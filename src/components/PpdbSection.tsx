import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Printer, Search } from 'lucide-react';
import {
  INITIAL_PPDB_RECORDS,
  SCHOOL_INFO,
  type PpdbSubmission,
} from '../data/madrasahData';

type PpdbTab = 'daftar' | 'syarat' | 'cek';

const STORAGE_KEY = 'mi_nurul_furqon_ppdb_records_v1';

interface FormState {
  studentName: string;
  nik: string;
  birthPlace: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  parentName: string;
  whatsapp: string;
  previousSchool: string;
  track: 'Reguler' | 'Tahfidz & Prestasi' | 'Afirmasi / KIP';
  address: string;
}

const INITIAL_FORM: FormState = {
  studentName: '',
  nik: '',
  birthPlace: '',
  birthDate: '',
  gender: 'Laki-laki',
  parentName: '',
  whatsapp: '',
  previousSchool: '',
  track: 'Reguler',
  address: '',
};

export function PpdbSection() {
  const [activeTab, setActiveTab] = useState<PpdbTab>('daftar');
  const [records, setRecords] = useState<PpdbSubmission[]>(INITIAL_PPDB_RECORDS);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [latestSubmission, setLatestSubmission] = useState<PpdbSubmission | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PpdbSubmission[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRecords(parsed);
        }
      }
    } catch {
      // Fallback to initial records
    }
  }, []);

  const persistRecords = (updated: PpdbSubmission[]) => {
    setRecords(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.studentName.trim()) nextErrors.studentName = 'Nama lengkap calon siswa wajib diisi.';
    if (!/^\d{16}$/.test(form.nik.trim())) {
      nextErrors.nik = 'NIK harus terdiri dari tepat 16 digit angka.';
    }
    if (!form.birthPlace.trim()) nextErrors.birthPlace = 'Tempat lahir wajib diisi.';
    if (!form.birthDate) nextErrors.birthDate = 'Tanggal lahir wajib dipilih.';
    if (!form.parentName.trim()) nextErrors.parentName = 'Nama orang tua / wali wajib diisi.';
    if (!/^(08|\+62|62)[0-9\-\s]{8,14}$/.test(form.whatsapp.trim())) {
      nextErrors.whatsapp = 'Masukkan nomor WhatsApp aktif (contoh: 081234567890).';
    }
    if (!form.address.trim()) nextErrors.address = 'Alamat lengkap domisili wajib diisi.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const nextSeq = String(records.length + 142).padStart(4, '0');
    const registrationId = `NF-2026-${nextSeq}`;
    const todayFormatted = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());

    const newRecord: PpdbSubmission = {
      registrationId,
      studentName: form.studentName.trim(),
      nik: form.nik.trim(),
      birthPlace: form.birthPlace.trim(),
      birthDate: form.birthDate,
      gender: form.gender,
      parentName: form.parentName.trim(),
      whatsapp: form.whatsapp.trim(),
      previousSchool: form.previousSchool.trim() || 'Belum / Dari Rumah',
      track: form.track,
      address: form.address.trim(),
      submittedAt: todayFormatted,
      status: 'Menunggu Verifikasi Berkas',
    };

    const updated = [newRecord, ...records];
    persistRecords(updated);
    setLatestSubmission(newRecord);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const matchedRecords = searchQuery.trim()
    ? records.filter(
        (r) =>
          r.registrationId.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
          r.studentName.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : [];

  return (
    <section id="ppdb" className="py-16 lg:py-24 border-b border-stone-200 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-emerald-900 mb-2">
              05. Penerimaan Peserta Didik Baru (PPDB)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-stone-900 tracking-tight leading-tight">
              Portal Pendaftaran Siswa Baru 2026/2027
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Menu portal PPDB"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200 self-start"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'daftar'}
              onClick={() => setActiveTab('daftar')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'daftar'
                  ? 'bg-white text-stone-900 border border-stone-200/80'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Formulir Pendaftaran
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'syarat'}
              onClick={() => setActiveTab('syarat')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'syarat'
                  ? 'bg-white text-stone-900 border border-stone-200/80'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Syarat &amp; Jadwal
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'cek'}
              onClick={() => setActiveTab('cek')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'cek'
                  ? 'bg-white text-stone-900 border border-stone-200/80'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Cek Status ({records.length})
            </button>
          </div>
        </div>

        {/* TAB 1: FORMULIR PENDAFTARAN */}
        {activeTab === 'daftar' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              {latestSubmission ? (
                <div className="border border-emerald-900/30 bg-[#FAF9F5] rounded-lg p-6 sm:p-8">
                  <div className="flex items-start gap-3 pb-5 border-b border-stone-200">
                    <CheckCircle2 className="w-6 h-6 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-emerald-900">
                        Pendaftaran Berhasil Tercatat
                      </p>
                      <h3 className="font-serif text-2xl font-medium text-stone-900 mt-1">
                        Bukti Pendaftaran PPDB MI Nurul Furqon
                      </h3>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 py-6 border-b border-stone-200 text-sm">
                    <div>
                      <dt className="text-xs text-stone-500">Nomor Registrasi</dt>
                      <dd className="font-mono font-semibold text-base text-emerald-900 mt-0.5 tabular-nums">
                        {latestSubmission.registrationId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone-500">Status Berkas</dt>
                      <dd className="font-medium text-stone-900 mt-0.5">{latestSubmission.status}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone-500">Nama Calon Siswa</dt>
                      <dd className="font-medium text-stone-900 mt-0.5">{latestSubmission.studentName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone-500">Jalur Pendaftaran</dt>
                      <dd className="font-medium text-stone-900 mt-0.5">{latestSubmission.track}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone-500">Orang Tua / Wali</dt>
                      <dd className="font-medium text-stone-900 mt-0.5">
                        {latestSubmission.parentName} ({latestSubmission.whatsapp})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone-500">Tanggal Daftar</dt>
                      <dd className="font-medium text-stone-900 mt-0.5 tabular-nums">
                        {latestSubmission.submittedAt}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs sm:text-sm text-stone-600 mt-5 leading-relaxed">
                    Simpan nomor registrasi di atas. Tim panitia PPDB akan menghubungi nomor WhatsApp Anda untuk konfirmasi jadwal verifikasi berkas fisik dan observasi ramah anak di madrasah.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopyId(latestSubmission.registrationId)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-stone-800 bg-white border border-stone-300 rounded-md hover:bg-stone-100 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{copiedId ? 'Nomor Disalin' : 'Salin Nomor Registrasi'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-stone-800 bg-white border border-stone-300 rounded-md hover:bg-stone-100 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Printer className="w-4 h-4" aria-hidden="true" />
                      <span>Cetak Bukti</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLatestSubmission(null)}
                      className="inline-flex items-center px-4 py-2 text-xs sm:text-sm font-medium text-white bg-emerald-900 rounded-md hover:bg-emerald-950 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Daftarkan Siswa Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-[#FAF9F5] border border-stone-200 rounded-lg p-6 sm:p-8 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="ppdb-studentName" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Nama Lengkap Calon Siswa (sesuai Akta Kelahiran)
                      </label>
                      <input
                        id="ppdb-studentName"
                        type="text"
                        value={form.studentName}
                        onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                        placeholder="Contoh: Muhammad Zayd Al-Farizi"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400"
                      />
                      {errors.studentName && (
                        <p className="text-xs text-red-700 mt-1">{errors.studentName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ppdb-nik" className="block text-xs font-medium text-stone-700 mb-1.5">
                        NIK Calon Siswa (16 Digit)
                      </label>
                      <input
                        id="ppdb-nik"
                        type="text"
                        inputMode="numeric"
                        maxLength={16}
                        value={form.nik}
                        onChange={(e) => setForm({ ...form, nik: e.target.value.replace(/\D/g, '') })}
                        placeholder="327501xxxxxxxxxx"
                        className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400 tabular-nums"
                      />
                      {errors.nik && <p className="text-xs text-red-700 mt-1">{errors.nik}</p>}
                    </div>

                    <div>
                      <label htmlFor="ppdb-gender" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Jenis Kelamin
                      </label>
                      <select
                        id="ppdb-gender"
                        value={form.gender}
                        onChange={(e) =>
                          setForm({ ...form, gender: e.target.value as 'Laki-laki' | 'Perempuan' })
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900"
                      >
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="ppdb-birthPlace" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Tempat Lahir
                      </label>
                      <input
                        id="ppdb-birthPlace"
                        type="text"
                        value={form.birthPlace}
                        onChange={(e) => setForm({ ...form, birthPlace: e.target.value })}
                        placeholder="Kota Bekasi"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400"
                      />
                      {errors.birthPlace && (
                        <p className="text-xs text-red-700 mt-1">{errors.birthPlace}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ppdb-birthDate" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Tanggal Lahir
                      </label>
                      <input
                        id="ppdb-birthDate"
                        type="date"
                        value={form.birthDate}
                        onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 tabular-nums"
                      />
                      {errors.birthDate && (
                        <p className="text-xs text-red-700 mt-1">{errors.birthDate}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ppdb-parentName" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Nama Lengkap Orang Tua / Wali
                      </label>
                      <input
                        id="ppdb-parentName"
                        type="text"
                        value={form.parentName}
                        onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                        placeholder="Nama Ayah atau Ibu"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400"
                      />
                      {errors.parentName && (
                        <p className="text-xs text-red-700 mt-1">{errors.parentName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ppdb-whatsapp" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Nomor WhatsApp Aktif
                      </label>
                      <input
                        id="ppdb-whatsapp"
                        type="tel"
                        value={form.whatsapp}
                        onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                        placeholder="0812xxxxxxxx"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400 tabular-nums"
                      />
                      {errors.whatsapp && (
                        <p className="text-xs text-red-700 mt-1">{errors.whatsapp}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ppdb-previousSchool" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Asal TK / RA (Opsional)
                      </label>
                      <input
                        id="ppdb-previousSchool"
                        type="text"
                        value={form.previousSchool}
                        onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                        placeholder="Contoh: RA Silaturrahim"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400"
                      />
                    </div>

                    <div>
                      <label htmlFor="ppdb-track" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Jalur Pendaftaran
                      </label>
                      <select
                        id="ppdb-track"
                        value={form.track}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            track: e.target.value as FormState['track'],
                          })
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900"
                      >
                        <option value="Reguler">Jalur Reguler</option>
                        <option value="Tahfidz & Prestasi">Jalur Tahfidz &amp; Prestasi</option>
                        <option value="Afirmasi / KIP">Jalur Afirmasi / KIP-Madrasah</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="ppdb-address" className="block text-xs font-medium text-stone-700 mb-1.5">
                        Alamat Domisili Lengkap
                      </label>
                      <textarea
                        id="ppdb-address"
                        rows={2}
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="Nama jalan, RT/RW, Kelurahan, Kecamatan"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400"
                      />
                      {errors.address && (
                        <p className="text-xs text-red-700 mt-1">{errors.address}</p>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-200">
                    <p className="text-xs text-stone-500">
                      Data calon siswa digunakan resmi oleh panitia PPDB {SCHOOL_INFO.name}.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-2.5 text-sm font-medium text-white bg-emerald-900 rounded-md hover:bg-emerald-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Kirim Pendaftaran PPDB
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Sidebar: Quick PPDB Guide */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="border border-stone-200 rounded-lg p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-2">
                  Gelombang Pendaftaran
                </p>
                <div className="space-y-4 divide-y divide-stone-100 text-sm">
                  <div className="pt-1">
                    <div className="font-semibold text-stone-900">Gelombang I (Berjalan)</div>
                    <div className="text-xs text-stone-600 mt-0.5 tabular-nums">
                      November 2026 – Maret 2027 · Kuota 2 Rombel
                    </div>
                  </div>
                  <div className="pt-3">
                    <div className="font-semibold text-stone-900">Gelombang II</div>
                    <div className="text-xs text-stone-600 mt-0.5 tabular-nums">
                      April 2027 – Juni 2027 · Menyesuaikan sisa kuota
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-stone-200 rounded-lg p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-2">
                  Bantuan Sekretariat PPDB
                </p>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">
                  Orang tua dapat berkonsultasi langsung dengan panitia setiap hari kerja pukul 08.00–14.00 WIB di kampus Jatikarya.
                </p>
                <div className="text-sm font-medium text-stone-900 tabular-nums">
                  Telp: {SCHOOL_INFO.phone}
                </div>
                <div className="text-xs text-stone-500 mt-1 break-all">{SCHOOL_INFO.email}</div>
              </div>
            </aside>
          </div>
        )}

        {/* TAB 2: SYARAT & JADWAL */}
        {activeTab === 'syarat' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 border border-stone-200 rounded-lg p-6 sm:p-8 bg-[#FAF9F5]">
              <h3 className="font-serif text-2xl font-medium text-stone-900 mb-5">
                Persyaratan Dokumen Calon Siswa
              </h3>
              <ol className="space-y-3.5 text-sm text-stone-700">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-emerald-900 pt-0.5 tabular-nums">01</span>
                  <span>Berusia minimal 6 tahun pada tanggal 1 Juli tahun ajaran berjalan.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-emerald-900 pt-0.5 tabular-nums">02</span>
                  <span>Fotokopi Akta Kelahiran calon peserta didik (2 lembar).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-emerald-900 pt-0.5 tabular-nums">03</span>
                  <span>Fotokopi Kartu Keluarga (KK) dan KTP kedua orang tua/wali (2 lembar).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-emerald-900 pt-0.5 tabular-nums">04</span>
                  <span>Pas foto berwarna latar merah ukuran 3×4 cm (4 lembar).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-emerald-900 pt-0.5 tabular-nums">05</span>
                  <span>Fotokopi ijazah/surat keterangan TK atau RA (jika ada) serta kartu KIP/PKH bagi pendaftar jalur afirmasi.</span>
                </li>
              </ol>
            </div>

            <div className="lg:col-span-6 border border-stone-200 rounded-lg p-6 sm:p-8 bg-white">
              <h3 className="font-serif text-2xl font-medium text-stone-900 mb-5">
                Alur Penerimaan Ramah Anak
              </h3>
              <ol className="divide-y divide-stone-200">
                <li className="pb-4">
                  <div className="text-xs font-medium text-emerald-900">Tahap 1 · Pengisian Formulir</div>
                  <div className="text-sm font-semibold text-stone-900 mt-1">
                    Pendaftaran Daring atau Langsung
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1">
                    Mengisi biodata melalui portal ini untuk memperoleh nomor registrasi resmi.
                  </p>
                </li>
                <li className="py-4">
                  <div className="text-xs font-medium text-emerald-900">Tahap 2 · Penyerahan Berkas</div>
                  <div className="text-sm font-semibold text-stone-900 mt-1">
                    Verifikasi Dokumen di Sekretariat
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1">
                    Orang tua membawa berkas fotokopi fisik sesuai jadwal yang diinformasikan panitia.
                  </p>
                </li>
                <li className="py-4">
                  <div className="text-xs font-medium text-emerald-900">Tahap 3 · Observasi KBC</div>
                  <div className="text-sm font-semibold text-stone-900 mt-1">
                    Pertemuan Santai &amp; Pemetaan Kesiapan
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1">
                    Bukan tes calistung yang kaku, melainkan pengenalan motorik, komunikasi, dan kenyamanan anak bersama guru.
                  </p>
                </li>
                <li className="pt-4">
                  <div className="text-xs font-medium text-emerald-900">Tahap 4 · Daftar Ulang</div>
                  <div className="text-sm font-semibold text-stone-900 mt-1">
                    Pengumuman &amp; Pengukuran Seragam
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1">
                    Penetapan kelas dan penyambutan keluarga baru MI Nurul Furqon.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        )}

        {/* TAB 3: CEK STATUS PENDAFTARAN */}
        {activeTab === 'cek' && (
          <div className="border border-stone-200 rounded-lg p-6 sm:p-8 bg-[#FAF9F5]">
            <div className="max-w-xl">
              <h3 className="font-serif text-2xl font-medium text-stone-900 mb-2">
                Lacak Status Pendaftaran PPDB
              </h3>
              <p className="text-sm text-stone-600 mb-5">
                Masukkan nomor registrasi (contoh: <span className="font-mono text-stone-800">NF-2026-0142</span>) atau nama calon siswa yang telah didaftarkan.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setHasSearched(true);
                }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setHasSearched(true);
                    }}
                    placeholder="Cari nomor registrasi atau nama siswa..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium text-white bg-emerald-900 rounded-md hover:bg-emerald-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Cari Data
                </button>
              </form>
            </div>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-stone-300 text-xs uppercase tracking-wider text-stone-500">
                    <th className="py-3 pr-4 font-medium">No. Registrasi</th>
                    <th className="py-3 px-4 font-medium">Nama Calon Siswa</th>
                    <th className="py-3 px-4 font-medium">Jalur</th>
                    <th className="py-3 px-4 font-medium">Tanggal Daftar</th>
                    <th className="py-3 pl-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {(hasSearched && searchQuery.trim() ? matchedRecords : records).map((item) => (
                    <tr key={item.registrationId}>
                      <td className="py-3.5 pr-4 font-mono text-xs font-medium text-emerald-900 tabular-nums whitespace-nowrap">
                        {item.registrationId}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-stone-900">{item.studentName}</td>
                      <td className="py-3.5 px-4 text-stone-600 whitespace-nowrap">{item.track}</td>
                      <td className="py-3.5 px-4 text-stone-600 tabular-nums whitespace-nowrap">
                        {item.submittedAt}
                      </td>
                      <td className="py-3.5 pl-4 text-stone-800 font-medium">{item.status}</td>
                    </tr>
                  ))}
                  {hasSearched && searchQuery.trim() && matchedRecords.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-stone-500">
                        Tidak ditemukan data pendaftaran untuk kata kunci “{searchQuery}”.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
