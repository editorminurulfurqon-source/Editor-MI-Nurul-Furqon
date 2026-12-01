export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  kicker: string;
  summary: string;
  details: string[];
  image?: string;
  imageAlt?: string;
  highlightMetric: string;
}

export interface ExtracurricularItem {
  id: string;
  name: string;
  category: 'Keagamaan' | 'Akademik' | 'Seni & Budaya' | 'Kepanduan & Olahraga';
  schedule: string;
  mentor: string;
  description: string;
}

export interface DailyRhythmItem {
  time: string;
  activity: string;
  note: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Prestasi' | 'Kegiatan' | 'Pengumuman';
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  body: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Lingkungan' | 'Pembelajaran' | 'Keagamaan' | 'Sains & Prestasi';
  year: string;
  caption: string;
  image: string;
  aspect: 'landscape' | 'portrait';
}

export interface PpdbSubmission {
  registrationId: string;
  studentName: string;
  nik: string;
  birthPlace: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  parentName: string;
  whatsapp: string;
  address: string;
  previousSchool: string;
  track: 'Reguler' | 'Tahfidz & Prestasi' | 'Afirmasi / KIP';
  submittedAt: string;
  status: 'Menunggu Verifikasi Berkas' | 'Terverifikasi — Jadwal Observasi';
}

export const SCHOOL_INFO = {
  name: 'MI Nurul Furqon',
  formalName: 'Madrasah Ibtidaiyah Swasta (MIS) Nurul Furqon',
  foundation: 'Yayasan Pendidikan Islam (YPI) Silaturrahim',
  established: '1969',
  npsn: '60709872',
  accreditation: 'Terakreditasi A',
  accreditationSk: 'SK BAN-SM No. 763/BAN-SM/SK/2019',
  tagline: 'Madrasah Mutu, Madrasah Dunia',
  motto: 'Mendidik dengan Hati, Membangun Generasi Islami',
  principal: 'Wawan Wahyudin Nur, S.Pd.I.',
  address:
    'Jl. Masjid Silaturrahim No. 06, Kalimanggis, RT. 002/RW. 003, Kel. Jatikarya, Kec. Jatisampurna, Kota Bekasi, Jawa Barat 17435',
  shortAddress: 'Jatikarya, Kec. Jatisampurna, Kota Bekasi',
  phone: '(021) 3885-2941',
  email: 'minurulfurqonjatisampurna@gmail.com',
  instagram: '@nurulfurqon1969',
  website: 'minurulfurqon.com',
  hours: 'Senin–Jumat, 07.00–14.00 WIB',
  images: {
    heroCampus: '/src/assets/images/hero_madrasah_campus_1796093104143.jpg',
    kbcClassroom: '/src/assets/images/program_kbc_classroom_1796093104037.jpg',
    tahfidzLibrary: '/src/assets/images/program_tahfidz_library_1796093105187.jpg',
    scienceOlympiad: '/src/assets/images/program_science_olympiad_1796093104902.jpg',
    principalPortrait: '/src/assets/images/headmaster_portrait_1796093105241.jpg',
  },
};

export const VISION_MISSION = {
  vision:
    'Membentuk pusat pendidikan dasar Islam yang unggul dalam mencetak generasi Rabbani yang berakhlakul karimah, cerdas secara intelektual, serta mandiri menghadapi perkembangan zaman.',
  missions: [
    'Menyelenggarakan pendidikan Islam yang memadukan ilmu pengetahuan umum dan ajaran agama secara integratif berbasis Kurikulum Berbasis Cinta (KBC).',
    'Membiasakan nilai-nilai akhlakul karimah, adab, serta ibadah harian dalam suasana belajar yang ramah anak dan penuh kasih sayang.',
    'Mengembangkan potensi, kecerdasan sains, literasi, kreativitas, dan kemandirian peserta didik melalui metode belajar aktif dan menyenangkan.',
    'Membangun kemitraan erat antara madrasah, orang tua, dan masyarakat di lingkungan Jatisampurna dalam mendampingi tumbuh kembang anak.',
  ],
  identityFacts: [
    { label: 'Nama Lembaga', value: 'MIS Nurul Furqon' },
    { label: 'NPSN', value: '60709872' },
    { label: 'Status & Naungan', value: 'Swasta · Kementerian Agama RI' },
    { label: 'Yayasan Penyelenggara', value: 'YPI Silaturrahim (Berdiri 1969)' },
    { label: 'Akreditasi', value: 'Peringkat A (BAN-SM 2019)' },
    { label: 'Kepala Madrasah', value: 'Wawan Wahyudin Nur, S.Pd.I.' },
  ],
};

export const CORE_PROGRAMS: ProgramItem[] = [
  {
    id: 'kbc',
    number: '01',
    title: 'Kurikulum Berbasis Cinta (KBC)',
    kicker: 'Pendekatan Pedagogis Utama',
    summary:
      'Setiap anak belajar paling baik ketika merasa aman, dihargai, dan disayangi. KBC memadukan kurikulum Kementerian Agama dengan pendampingan emosional yang hangat tanpa tekanan.',
    details: [
      'Pembelajaran tematik interaktif berbasis proyek kolaboratif di kelas kecil yang kondusif.',
      'Komunikasi positif guru-siswa yang menumbuhkan rasa ingin tahu, empati, dan kepercayaan diri.',
      'Laporan perkembangan karakter dan literasi berkala kepada orang tua setiap tengah semester.',
    ],
    image: SCHOOL_INFO.images.kbcClassroom,
    imageAlt: 'Guru membimbing siswa MI Nurul Furqon membaca bersama di ruang kelas',
    highlightMetric: '100% Ruang Kelas Ramah Anak',
  },
  {
    id: 'tahfidz',
    number: '02',
    title: 'Tahfidz & Pembiasaan Adab Islami',
    kicker: 'Penguatan IMTAQ & Karakter',
    summary:
      'Menanamkan kecintaan kepada Al-Qur’an dan pembiasaan ibadah sejak usia dini melalui setoran hafalan bertahap, Shalat Dhuha berjamaah, dan keteladanan akhlak harian.',
    details: [
      'Target hafalan Juz 30 (Juz Amma) dan surat-surat pilihan dengan bimbingan tajwid yang tepat.',
      'Pembiasaan Shalat Dhuha, doa harian, dan Shalat Dzuhur berjamaah sebelum kepulangan.',
      'Kegiatan Pesantren Kilat, peringatan hari besar Islam, serta santunan sosial bersama wali murid.',
    ],
    image: SCHOOL_INFO.images.tahfidzLibrary,
    imageAlt: 'Sudut baca dan pembelajaran Tahfidz Al-Qur’an di MI Nurul Furqon',
    highlightMetric: 'Target Minimal Hafal Juz 30 Lulusan',
  },
  {
    id: 'sains',
    number: '03',
    title: 'Pembinaan Sains, Literasi & KSM',
    kicker: 'Kesiapan Akademik & Olimpiade',
    summary:
      'Menyeimbangkan kekuatan IMTAQ dan IPTEK melalui pengamatan laboratorium sederhana, logika matematika, serta klub persiapan Kompetisi Sains Madrasah (KSM).',
    details: [
      'Praktikum sains dasar dan eksplorasi lingkungan sekitar secara terbimbing mulai kelas IV.',
      'Kelas intensif olimpiade matematika dan IPA bagi siswa berbakat tingkat kecamatan dan kota.',
      'Integrasi portal akademik dan asesmen digital untuk membiasakan literasi teknologi sejak dasar.',
    ],
    image: SCHOOL_INFO.images.scienceOlympiad,
    imageAlt: 'Siswa melakukan pengamatan sains menggunakan mikroskop dan model botani',
    highlightMetric: 'Juara Umum Olimpiade Sains Tingkat Kecamatan',
  },
];

export const EXTRACURRICULARS: ExtracurricularItem[] = [
  {
    id: 'tahfidz-club',
    name: 'Tahfidz & Tilawah Al-Qur’an',
    category: 'Keagamaan',
    schedule: 'Selasa & Kamis · 13.30–14.45 WIB',
    mentor: 'Tim Pembina Keagamaan',
    description: 'Pendalaman hafalan Juz 30–29, perbaikan makharijul huruf, serta latihan MTQ anak.',
  },
  {
    id: 'ksm-sains',
    name: 'Klub Olimpiade Sains & Matematika',
    category: 'Akademik',
    schedule: 'Rabu · 13.30–15.00 WIB',
    mentor: 'Pembina KSM & Guru Kelas Tinggi',
    description: 'Latihan soal pemecahan masalah, eksperimen IPA terpadu, dan persiapan KSM tingkat kota.',
  },
  {
    id: 'pramuka',
    name: 'Pramuka Penggalang & Siaga',
    category: 'Kepanduan & Olahraga',
    schedule: 'Jumat · 13.30–15.00 WIB',
    mentor: 'Pembina Gugus Depan Jatisampurna',
    description: 'Melatih kemandirian, kepemimpinan regu, tali-temali, dan kepedulian sosial di lapangan.',
  },
  {
    id: 'pildacil',
    name: 'Pildacil & Literasi Pidato',
    category: 'Keagamaan',
    schedule: 'Senin · 13.30–14.30 WIB',
    mentor: 'Guru Bahasa & Keagamaan',
    description: 'Mengasah keberanian berbicara di depan umum dengan materi dakwah ringan dan santun.',
  },
  {
    id: 'kaligrafi',
    name: 'Seni Kaligrafi & Lukis Islami',
    category: 'Seni & Budaya',
    schedule: 'Selasa · 13.30–14.45 WIB',
    mentor: 'Pembina Seni Madrasah',
    description: 'Pengenalan khat dasar (Naskhi) dan komposisi warna untuk festival seni pelajar.',
  },
  {
    id: 'hadroh',
    name: 'Hadroh & Marawis',
    category: 'Seni & Budaya',
    schedule: 'Kamis · 13.30–15.00 WIB',
    mentor: 'Pelatih Seni Musik Islami',
    description: 'Pelestarian seni sholawat dan kekompakan ritme kelompok untuk acara madrasah.',
  },
  {
    id: 'silat',
    name: 'Pencak Silat Pelajar',
    category: 'Kepanduan & Olahraga',
    schedule: 'Sabtu · 08.00–10.00 WIB',
    mentor: 'Pelatih IPSI Kota Bekasi',
    description: 'Pembinaan kebugaran jasmani, sportivitas, serta bela diri tradisional Indonesia.',
  },
  {
    id: 'english-club',
    name: 'Klub Bahasa Arab & Inggris Dasar',
    category: 'Akademik',
    schedule: 'Rabu · 13.30–14.30 WIB',
    mentor: 'Guru Bahasa',
    description: 'Percakapan harian sederhana, kosakata tematik, dan permainan bahasa interaktif.',
  },
];

export const DAILY_RHYTHM: DailyRhythmItem[] = [
  {
    time: '06.45 – 07.15',
    activity: 'Penyambutan Pagi & 5S',
    note: 'Guru menyambut siswa di gerbang madrasah dengan salam, senyum, dan pengecekan kerapian.',
  },
  {
    time: '07.15 – 07.45',
    activity: 'Shalat Dhuha & Murojaah Pagi',
    note: 'Pembiasaan shalat berjamaah, Asmaul Husna, dan setoran hafalan surat pendek.',
  },
  {
    time: '07.45 – 12.00',
    activity: 'Pembelajaran Tematik & KBC',
    note: 'Matematika, Sains, Bahasa, dan PAI dengan pendekatan aktif ramah anak serta jeda istirahat sehat.',
  },
  {
    time: '12.00 – 13.00',
    activity: 'Shalat Dzuhur Berjamaah & Makan Siang',
    note: 'Melatih adab makan bersama, tanggung jawab kebersihan kelas, dan shalat tertib.',
  },
  {
    time: '13.00 – 14.30',
    activity: 'Penguatan Literasi & Ekstrakurikuler',
    note: 'Pendampingan tugas, pojok baca perpustakaan, atau kegiatan bakat sesuai jadwal pilihan.',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'juara-umum-olimpiade-sains',
    title: 'Kontingen MI Nurul Furqon Raih Juara Umum Olimpiade Sains Tingkat Kecamatan',
    category: 'Prestasi',
    date: '14 November 2026',
    readTime: '3 menit baca',
    author: 'Redaksi Madrasah',
    featured: true,
    image: SCHOOL_INFO.images.scienceOlympiad,
    imageAlt: 'Tim Olimpiade Sains MI Nurul Furqon berlatih di laboratorium kelas',
    excerpt:
      'Berkat ketekunan pembinaan rutin di Klub Sains & Matematika, siswa-siswi kelas IV dan V berhasil membawa pulang piala juara umum pada ajang olimpiade tingkat Kecamatan Jatisampurna.',
    body: [
      'Suasana haru dan bangga menyelimuti halaman MI Nurul Furqon di Jatikarya setelah kontingen olimpiade sains madrasah dinyatakan meraih predikat Juara Umum pada ajang Olimpiade Sains Pelajar tingkat Kecamatan Jatisampurna, Kota Bekasi.',
      'Kepala Madrasah, Wawan Wahyudin Nur, S.Pd.I., menyampaikan bahwa capaian ini merupakan buah dari konsistensi program pembinaan akademik berbasis eksplorasi nyata yang dilakukan setiap pekan oleh para guru pendamping.',
      '“Kami tidak melatih anak-anak dengan hafalan rumus semata, melainkan mengajak mereka mengamati fenomena alam secara langsung dengan rasa ingin tahu yang gembira,” ujar beliau dalam upacara apresiasi pagi di halaman madrasah.',
      'Para peserta didik peraih medali selanjutnya dipersiapkan untuk mengikuti seleksi Kompetisi Sains Madrasah (KSM) tingkat Kota Bekasi bersama pembina khusus dari jajaran guru kelas tinggi.',
    ],
  },
  {
    id: 'pembukaan-ppdb-2026-2027',
    title: 'Pendaftaran Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 Resmi Dibuka',
    category: 'Pengumuman',
    date: '2 November 2026',
    readTime: '2 menit baca',
    author: 'Panitia PPDB',
    image: SCHOOL_INFO.images.heroCampus,
    imageAlt: 'Suasana pagi siswa MI Nurul Furqon di halaman madrasah',
    excerpt:
      'Calon wali murid kini dapat melakukan pendaftaran secara daring melalui portal resmi madrasah untuk Gelombang I maupun datang langsung ke sekretariat YPI Silaturrahim.',
    body: [
      'Madrasah Ibtidaiyah Swasta (MIS) Nurul Furqon secara resmi membuka Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027. Tahun ini, panitia membuka tiga jalur penerimaan meliputi Jalur Reguler, Jalur Tahfidz & Prestasi, serta Jalur Afirmasi/KIP.',
      'Calon peserta didik disyaratkan telah berusia minimal 6 tahun pada bulan Juli tahun ajaran berjalan, melampirkan fotokopi Akta Kelahiran, Kartu Keluarga, serta pas foto terbaru ukuran 3x4.',
      'Proses observasi kesiapan belajar anak dilakukan secara ramah dan menyenangkan tanpa tes baca-tulis-hitung yang membebani calon siswa baru, sejalan dengan komitmen Kurikulum Berbasis Cinta (KBC).',
    ],
  },
  {
    id: 'implementasi-kurikulum-berbasis-cinta',
    title: 'Menghadirkan Ruang Kelas Ramah Anak Melalui Kurikulum Berbasis Cinta (KBC)',
    category: 'Kegiatan',
    date: '19 Oktober 2026',
    readTime: '4 menit baca',
    author: 'Tim Kurikulum',
    image: SCHOOL_INFO.images.kbcClassroom,
    imageAlt: 'Kegiatan literasi bersama dalam kelas Kurikulum Berbasis Cinta',
    excerpt:
      'Lokakarya internal guru MI Nurul Furqon memperkuat metode pembelajaran empatik agar setiap siswa bertumbuh dengan rasa aman, ceria, dan cinta terhadap ilmu.',
    body: [
      'Seluruh dewan guru MI Nurul Furqon mengikuti pendalaman implementasi Kurikulum Berbasis Cinta (KBC) yang menjadi ciri khas pendidikan di madrasah ini.',
      'Dalam penerapannya, guru berperan sebagai pendamping tumbuh kembang anak yang memadukan ketegasan adab dengan kelembutan komunikasi. Setiap pagi diawali dengan sapaan hangat dan refleksi perasaan singkat sebelum materi inti dimulai.',
      'Pendekatan ini terbukti meningkatkan keterlibatan aktif siswa di kelas serta memperkuat hubungan saling percaya antara wali kelas dan orang tua di rumah.',
    ],
  },
  {
    id: 'santunan-yatim-dan-pesantren-kilat',
    title: 'Kegiatan Pesantren Kilat & Santunan Sosial Bersama Keluarga Besar YPI Silaturrahim',
    category: 'Kegiatan',
    date: '4 Oktober 2026',
    readTime: '3 menit baca',
    author: 'Bidang Kesiswaan',
    excerpt:
      'Menumbuhkan kepekaan sosial peserta didik sejak dini melalui kegiatan berbagi paket pendidikan, kajian adab, dan buka bersama di lingkungan Masjid Silaturrahim.',
    body: [
      'Sebagai bagian dari pendidikan karakter akhlakul karimah, siswa-siswi kelas I hingga VI berpartisipasi dalam kegiatan bakti sosial dan santunan anak yatim di lingkungan Kelurahan Jatikarya.',
      'Melalui kegiatan ini, para siswa belajar secara langsung makna kepedulian, berbagi rezeki dari tabungan kelas masing-masing, serta mempererat ukhuwah Islamiyah bersama warga sekitar madrasah.',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Suasana Pagi di Halaman Madrasah',
    category: 'Lingkungan',
    year: '2026',
    caption: 'Fig. 1 — Siswa-siswi memasuki area halaman madrasah di Jl. Masjid Silaturrahim pada pagi hari.',
    image: SCHOOL_INFO.images.heroCampus,
    aspect: 'landscape',
  },
  {
    id: 'gal-2',
    title: 'Lingkar Literasi Kurikulum Berbasis Cinta',
    category: 'Pembelajaran',
    year: '2026',
    caption: 'Fig. 2 — Pendampingan membaca bersama dalam suasana kelas yang hangat dan inklusif.',
    image: SCHOOL_INFO.images.kbcClassroom,
    aspect: 'landscape',
  },
  {
    id: 'gal-3',
    title: 'Pembinaan Tahfidz & Sudut Baca Qur’ani',
    category: 'Keagamaan',
    year: '2026',
    caption: 'Fig. 3 — Kegiatan setoran hafalan Juz 30 dan pembinaan adab di ruang perpustakaan madrasah.',
    image: SCHOOL_INFO.images.tahfidzLibrary,
    aspect: 'landscape',
  },
  {
    id: 'gal-4',
    title: 'Praktikum Sains & Persiapan KSM',
    category: 'Sains & Prestasi',
    year: '2026',
    caption: 'Fig. 4 — Eksplorasi botani dan pengamatan mikroskop oleh anggota Klub Sains MI Nurul Furqon.',
    image: SCHOOL_INFO.images.scienceOlympiad,
    aspect: 'landscape',
  },
  {
    id: 'gal-5',
    title: 'Kepemimpinan & Pendampingan Akademik',
    category: 'Lingkungan',
    year: '2026',
    caption: 'Fig. 5 — Kepala Madrasah Wawan Wahyudin Nur, S.Pd.I. meninjau fasilitas perpustakaan sekolah.',
    image: SCHOOL_INFO.images.principalPortrait,
    aspect: 'portrait',
  },
];

export const INITIAL_PPDB_RECORDS: PpdbSubmission[] = [
  {
    registrationId: 'NF-2026-0142',
    studentName: 'Ahmad Rayyan Al-Fatih',
    nik: '3275011205190004',
    birthPlace: 'Kota Bekasi',
    birthDate: '2019-05-12',
    gender: 'Laki-laki',
    parentName: 'Hendra Wijaya',
    whatsapp: '0812-8840-1920',
    address: 'Jl. Kalimanggis Raya RT 03/02, Jatikarya, Jatisampurna',
    previousSchool: 'RA Silaturrahim Jatikarya',
    track: 'Reguler',
    submittedAt: '12 November 2026',
    status: 'Terverifikasi — Jadwal Observasi',
  },
  {
    registrationId: 'NF-2026-0143',
    studentName: 'Aisyah Humaira Zahra',
    nik: '3275015408190007',
    birthPlace: 'Jakarta',
    birthDate: '2019-08-14',
    gender: 'Perempuan',
    parentName: 'Siti Rahmawati',
    whatsapp: '0856-9120-4418',
    address: 'Perumahan Kranggan Permai Blok BS, Jatisampurna',
    previousSchool: 'TK Islam Al-Ikhlas',
    track: 'Tahfidz & Prestasi',
    submittedAt: '18 November 2026',
    status: 'Menunggu Verifikasi Berkas',
  },
];
