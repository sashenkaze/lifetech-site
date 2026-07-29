// TODO: Replace this static data with fetch from WordPress Headless CMS REST API.
// WordPress endpoint: http://localhost/wordpress/wp-json/wp/v2/pages?slug=solutions&_embed
// ACF Field Group: "Solutions Fields" with structure (ACF Free + Repeaterly compatible):
// - section_eyebrow (Text) - Optional
// - section_title (Text) - Section title
// - section_sub (Text Area) - Optional subtitle
// - categories (Repeater) - Array of categories
//   - key (Text) - Category key (e.g., 'banking')
//   - title (Text) - Category title (ID or EN based on page language)
//   - items (Repeater) - Array of items in category
//     - name (Text) - Item name/title
//     - description (Text Area) - Item description
// Polylang setup: Create 2 pages - /solutions/ (ID) and /solutions-en/ (EN)

export const SOLUTION_DETAILS = [
  {
    slug: 'core-banking',
    title: 'Core Banking System',
    subtitle: {
      id: 'Tulang punggung operasional bank — rekening, transaksi, dan pelaporan dalam satu sistem terintegrasi.',
      en: 'The operational backbone of a bank — accounts, transactions, and reporting in one integrated system.',
    },
    category: 'banking',
    tags: ['Core Banking', 'Banking', 'Perbankan', 'Transaction Processing'],
    hero: {
      overviewPoints: [
        { id: 'Manajemen rekening nasabah terpusat', en: 'Centralized customer account management' },
        { id: 'Pemrosesan transaksi real-time', en: 'Real-time transaction processing' },
        { id: 'Pelaporan regulasi otomatis (OJK)', en: 'Automated regulatory reporting (OJK)' },
        { id: 'Integrasi multi-channel perbankan', en: 'Multi-channel banking integration' },
        { id: 'Keamanan berlapis dengan enkripsi end-to-end', en: 'Layered security with end-to-end encryption' },
      ],
    },
    about: {
      id: 'Core Banking System dari Lifetech adalah sistem inti yang menopang seluruh operasional bank, mulai dari pengelolaan rekening nasabah, pemrosesan transaksi harian, hingga pelaporan keuangan kepada regulator. Sistem ini dirancang untuk skalabilitas tinggi, mampu menangani jutaan transaksi per hari dengan keandalan 99,9% uptime. Dengan arsitektur modern berbasis microservices, sistem kami memudahkan integrasi dengan channel digital, fintech pihak ketiga, dan ekosistem payment nasional.',
      en: 'Lifetech\'s Core Banking System is the central system that supports all bank operations, from customer account management and daily transaction processing to financial reporting to regulators. Designed for high scalability, it can handle millions of transactions per day with 99.9% uptime reliability. With a modern microservices-based architecture, our system simplifies integration with digital channels, third-party fintechs, and the national payment ecosystem.',
    },
    features: [
      {
        icon: 'database',
        title: { id: 'Manajemen Rekening', en: 'Account Management' },
        description: {
          id: 'Kelola seluruh siklus hidup rekening nasabah: pembukaan, pemeliharaan, hingga penutupan dengan alur kerja yang terstandarisasi.',
          en: 'Manage the entire customer account lifecycle: opening, maintenance, and closure with standardized workflows.',
        },
      },
      {
        icon: 'zap',
        title: { id: 'Pemrosesan Transaksi Real-time', en: 'Real-time Transaction Processing' },
        description: {
          id: 'Proses transfer, setoran, dan tarik tunai secara instan dengan validasi berlapis dan audit trail lengkap.',
          en: 'Process transfers, deposits, and withdrawals instantly with multi-layer validation and a full audit trail.',
        },
      },
      {
        icon: 'file-text',
        title: { id: 'Pelaporan Regulasi', en: 'Regulatory Reporting' },
        description: {
          id: 'Generate laporan OJK, BI, dan PPATK secara otomatis sesuai format terbaru yang berlaku.',
          en: 'Automatically generate OJK, BI, and PPATK reports in the latest applicable formats.',
        },
      },
      {
        icon: 'link',
        title: { id: 'Integrasi API Terbuka', en: 'Open API Integration' },
        description: {
          id: 'Hubungkan sistem dengan channel digital, payment gateway, dan layanan fintech melalui REST API yang terstandarisasi.',
          en: 'Connect the system with digital channels, payment gateways, and fintech services through standardized REST APIs.',
        },
      },
      {
        icon: 'shield',
        title: { id: 'Keamanan & Kepatuhan', en: 'Security & Compliance' },
        description: {
          id: 'Enkripsi data, kontrol akses berbasis peran, dan audit log lengkap untuk memenuhi standar keamanan perbankan.',
          en: 'Data encryption, role-based access control, and comprehensive audit logs to meet banking security standards.',
        },
      },
      {
        icon: 'bar-chart',
        title: { id: 'Analitik & Dashboard', en: 'Analytics & Dashboard' },
        description: {
          id: 'Pantau kesehatan operasional bank secara real-time melalui dashboard eksekutif yang informatif.',
          en: 'Monitor the operational health of the bank in real-time through informative executive dashboards.',
        },
      },
    ],
    brochureUrl: null,
    scheduleDemoUrl: '/contact',
  },
  {
    slug: 'aml-software',
    title: 'Anti-Money Laundering Software',
    subtitle: {
      id: 'Deteksi dan cegah pencucian uang secara proaktif sesuai standar OJK dan Bank Indonesia.',
      en: 'Proactively detect and prevent money laundering per OJK and Bank Indonesia standards.',
    },
    category: 'regtech',
    tags: ['AML', 'RegTech', 'Compliance', 'Financial Crime', 'PPATK'],
    hero: {
      overviewPoints: [
        { id: 'Pemantauan transaksi real-time 24/7', en: 'Real-time transaction monitoring 24/7' },
        { id: 'Deteksi anomali berbasis AI & machine learning', en: 'AI & machine learning anomaly detection' },
        { id: 'Pelaporan STR/CTR otomatis ke PPATK', en: 'Automated STR/CTR reporting to PPATK' },
        { id: 'Screening daftar hitam & sanksi internasional', en: 'Blacklist & international sanctions screening' },
        { id: 'Kalibrasi aturan deteksi yang fleksibel', en: 'Flexible detection rule calibration' },
      ],
    },
    about: {
      id: 'AML Software Lifetech membantu lembaga keuangan mematuhi regulasi anti-pencucian uang yang semakin ketat. Sistem kami menggunakan kombinasi aturan berbasis risiko dan kecerdasan buatan untuk memantau seluruh transaksi secara real-time, mengidentifikasi pola mencurigakan, dan menghasilkan laporan Suspicious Transaction Report (STR) serta Cash Transaction Report (CTR) secara otomatis ke PPATK. Dengan antarmuka investigasi yang intuitif, tim compliance dapat menyelesaikan kasus dengan efisien.',
      en: 'Lifetech\'s AML Software helps financial institutions comply with increasingly strict anti-money laundering regulations. Our system uses a combination of risk-based rules and artificial intelligence to monitor all transactions in real-time, identify suspicious patterns, and automatically generate Suspicious Transaction Reports (STR) and Cash Transaction Reports (CTR) to PPATK. With an intuitive investigation interface, compliance teams can resolve cases efficiently.',
    },
    features: [
      {
        icon: 'eye',
        title: { id: 'Pemantauan Transaksi', en: 'Transaction Monitoring' },
        description: {
          id: 'Pantau seluruh transaksi secara real-time dengan lebih dari 200 skenario deteksi yang dapat dikonfigurasi.',
          en: 'Monitor all transactions in real-time with over 200 configurable detection scenarios.',
        },
      },
      {
        icon: 'cpu',
        title: { id: 'Deteksi Berbasis AI', en: 'AI-based Detection' },
        description: {
          id: 'Model machine learning yang terus belajar untuk mengurangi false positive dan meningkatkan akurasi deteksi.',
          en: 'Continuously learning machine learning models to reduce false positives and improve detection accuracy.',
        },
      },
      {
        icon: 'user-check',
        title: { id: 'Manajemen Investigasi', en: 'Investigation Management' },
        description: {
          id: 'Alur kerja investigasi terstruktur dengan penugasan kasus, eskalasi, dan dokumentasi dalam satu platform.',
          en: 'Structured investigation workflows with case assignment, escalation, and documentation in one platform.',
        },
      },
      {
        icon: 'list',
        title: { id: 'Sanctions Screening', en: 'Sanctions Screening' },
        description: {
          id: 'Pencocokan otomatis terhadap daftar sanksi OFAC, PEP, dan daftar hitam lokal secara real-time.',
          en: 'Automatic matching against OFAC, PEP, and local blacklists in real-time.',
        },
      },
      {
        icon: 'file-text',
        title: { id: 'Pelaporan Regulasi', en: 'Regulatory Reporting' },
        description: {
          id: 'Generate STR dan CTR secara otomatis dalam format yang sesuai dengan ketentuan PPATK terkini.',
          en: 'Automatically generate STR and CTR in formats compliant with the latest PPATK requirements.',
        },
      },
      {
        icon: 'activity',
        title: { id: 'Risk Scoring Nasabah', en: 'Customer Risk Scoring' },
        description: {
          id: 'Profil risiko dinamis untuk setiap nasabah berdasarkan perilaku transaksi dan data demografis.',
          en: 'Dynamic risk profiles for each customer based on transaction behavior and demographic data.',
        },
      },
    ],
    brochureUrl: null,
    scheduleDemoUrl: '/contact',
  },
  {
    slug: 'digital-banking',
    title: 'Digital Banking Solution',
    subtitle: {
      id: 'Layanan perbankan digital yang dapat diakses nasabah kapan saja, di mana saja, melalui berbagai channel.',
      en: 'Digital banking services accessible to customers anytime, anywhere, across multiple channels.',
    },
    category: 'banking',
    tags: ['Digital Banking', 'Mobile Banking', 'Internet Banking', 'Omnichannel'],
    hero: {
      overviewPoints: [
        { id: 'Aplikasi mobile & internet banking terintegrasi', en: 'Integrated mobile & internet banking app' },
        { id: 'Onboarding nasabah digital dengan e-KYC', en: 'Digital customer onboarding with e-KYC' },
        { id: 'Transfer & pembayaran instan lintas jaringan', en: 'Instant transfers & payments across networks' },
        { id: 'Notifikasi real-time & manajemen limit transaksi', en: 'Real-time notifications & transaction limit management' },
        { id: 'Antarmuka yang dapat dikustomisasi (white-label)', en: 'Customizable white-label interface' },
      ],
    },
    about: {
      id: 'Digital Banking Solution Lifetech menghadirkan pengalaman perbankan yang mulus di era digital. Platform kami memungkinkan bank dan koperasi untuk meluncurkan layanan mobile banking dan internet banking berfitur lengkap dalam waktu singkat. Dengan dukungan e-KYC untuk onboarding nasabah baru secara digital, integrasi payment ekosistem nasional (BI-FAST, QRIS, Virtual Account), dan arsitektur yang aman dan scalable, bank Anda dapat bersaing di era open banking.',
      en: 'Lifetech\'s Digital Banking Solution delivers a seamless banking experience in the digital era. Our platform enables banks and cooperatives to launch full-featured mobile and internet banking services quickly. With e-KYC support for digital onboarding of new customers, national payment ecosystem integration (BI-FAST, QRIS, Virtual Account), and a secure, scalable architecture, your bank can compete in the open banking era.',
    },
    features: [
      {
        icon: 'smartphone',
        title: { id: 'Mobile Banking App', en: 'Mobile Banking App' },
        description: {
          id: 'Aplikasi native iOS & Android dengan UX yang intuitif, mendukung biometrik dan face recognition untuk login.',
          en: 'Native iOS & Android app with an intuitive UX, supporting biometrics and face recognition for login.',
        },
      },
      {
        icon: 'globe',
        title: { id: 'Internet Banking', en: 'Internet Banking' },
        description: {
          id: 'Portal web responsif dengan fitur lengkap untuk nasabah individu maupun korporat.',
          en: 'Responsive web portal with full features for both individual and corporate customers.',
        },
      },
      {
        icon: 'user-plus',
        title: { id: 'Digital Onboarding', en: 'Digital Onboarding' },
        description: {
          id: 'Buka rekening baru 100% digital dengan verifikasi e-KYC yang terintegrasi dengan Dukcapil.',
          en: 'Open a new account 100% digitally with e-KYC verification integrated with Dukcapil.',
        },
      },
      {
        icon: 'credit-card',
        title: { id: 'Pembayaran & Transfer', en: 'Payments & Transfers' },
        description: {
          id: 'Dukung BI-FAST, QRIS, transfer antar-bank, pembayaran tagihan, dan top-up e-wallet dalam satu platform.',
          en: 'Support BI-FAST, QRIS, interbank transfers, bill payments, and e-wallet top-ups in one platform.',
        },
      },
      {
        icon: 'bell',
        title: { id: 'Notifikasi & Alert', en: 'Notifications & Alerts' },
        description: {
          id: 'Push notification dan SMS/email alert untuk setiap transaksi, memastikan nasabah selalu terinformasi.',
          en: 'Push notifications and SMS/email alerts for every transaction, keeping customers always informed.',
        },
      },
      {
        icon: 'settings',
        title: { id: 'Konfigurasi White-label', en: 'White-label Configuration' },
        description: {
          id: 'Sesuaikan tampilan, logo, dan fitur platform dengan identitas brand bank Anda tanpa perlu coding.',
          en: 'Customize the platform\'s appearance, logo, and features to match your bank\'s brand identity without coding.',
        },
      },
    ],
    brochureUrl: null,
    scheduleDemoUrl: '/contact',
  },
  {
    slug: 'hr-payroll',
    title: 'HR & Payroll System',
    subtitle: {
      id: 'Otomasi penggajian, kehadiran, dan administrasi SDM untuk efisiensi operasional bisnis Anda.',
      en: 'Automate payroll, attendance, and HR administration for your business operational efficiency.',
    },
    category: 'enterprise',
    tags: ['HR', 'Payroll', 'Human Resources', 'HRIS', 'Enterprise'],
    hero: {
      overviewPoints: [
        { id: 'Perhitungan gaji & PPh 21 otomatis', en: 'Automated salary & PPh 21 calculation' },
        { id: 'Manajemen kehadiran dengan integrasi absensi', en: 'Attendance management with absensi integration' },
        { id: 'Self-service portal karyawan (ESS)', en: 'Employee self-service portal (ESS)' },
        { id: 'Manajemen cuti & lembur yang fleksibel', en: 'Flexible leave & overtime management' },
        { id: 'Laporan payroll & compliance pajak otomatis', en: 'Automated payroll & tax compliance reports' },
      ],
    },
    about: {
      id: 'HR & Payroll System Lifetech dirancang untuk menyederhanakan dan mengotomasi seluruh proses administrasi sumber daya manusia, dari rekrutmen, onboarding, manajemen kehadiran, perhitungan gaji yang patuh PPh 21, hingga pelaporan BPJS. Dengan portal self-service karyawan, staf HR terbebas dari tugas administratif repetitif dan dapat fokus pada pengembangan talenta yang lebih strategis.',
      en: 'Lifetech\'s HR & Payroll System is designed to simplify and automate all human resource administration processes, from recruitment and onboarding, attendance management, and PPh 21-compliant payroll calculation, to BPJS reporting. With an employee self-service portal, HR staff are freed from repetitive administrative tasks and can focus on more strategic talent development.',
    },
    features: [
      {
        icon: 'dollar-sign',
        title: { id: 'Penggajian Otomatis', en: 'Automated Payroll' },
        description: {
          id: 'Kalkulasi gaji, tunjangan, potongan, dan PPh 21 secara otomatis setiap bulan dengan akurasi tinggi.',
          en: 'Automatically calculate salary, allowances, deductions, and PPh 21 every month with high accuracy.',
        },
      },
      {
        icon: 'clock',
        title: { id: 'Manajemen Kehadiran', en: 'Attendance Management' },
        description: {
          id: 'Integrasi dengan mesin absensi fingerprint, face recognition, atau aplikasi mobile GPS-based.',
          en: 'Integrates with fingerprint, face recognition attendance machines, or GPS-based mobile apps.',
        },
      },
      {
        icon: 'calendar',
        title: { id: 'Manajemen Cuti & Lembur', en: 'Leave & Overtime Management' },
        description: {
          id: 'Pengajuan dan persetujuan cuti serta lembur secara digital dengan alur approval yang dapat dikonfigurasi.',
          en: 'Digital leave and overtime submission and approval with configurable approval workflows.',
        },
      },
      {
        icon: 'users',
        title: { id: 'Employee Self-Service', en: 'Employee Self-Service' },
        description: {
          id: 'Portal mandiri untuk karyawan: lihat slip gaji, ajukan cuti, update data pribadi, dan akses informasi HR.',
          en: 'Self-service portal for employees: view payslips, apply for leave, update personal data, and access HR info.',
        },
      },
      {
        icon: 'briefcase',
        title: { id: 'Manajemen Rekrutmen', en: 'Recruitment Management' },
        description: {
          id: 'Kelola proses rekrutmen dari posting lowongan, seleksi kandidat, hingga onboarding karyawan baru.',
          en: 'Manage the recruitment process from job posting and candidate screening to new employee onboarding.',
        },
      },
      {
        icon: 'file-text',
        title: { id: 'Laporan & Compliance', en: 'Reports & Compliance' },
        description: {
          id: 'Generate laporan payroll, SPT PPh 21, dan laporan BPJS Ketenagakerjaan & Kesehatan secara otomatis.',
          en: 'Automatically generate payroll reports, PPh 21 tax returns, and BPJS Employment & Health reports.',
        },
      },
    ],
    brochureUrl: null,
    scheduleDemoUrl: '/contact',
  },
  {
    slug: 'pos-software',
    title: 'Point of Sale Software & Device',
    subtitle: {
      id: 'Perangkat lunak dan perangkat kasir modern untuk transaksi ritel yang cepat, akurat, dan terhubung.',
      en: 'Modern cashier software and devices for fast, accurate, and connected retail transactions.',
    },
    category: 'enterprise',
    tags: ['POS', 'Retail', 'Kasir', 'Point of Sale', 'Enterprise'],
    hero: {
      overviewPoints: [
        { id: 'Antarmuka kasir yang cepat & mudah digunakan', en: 'Fast & easy-to-use cashier interface' },
        { id: 'Manajemen inventori & stok real-time', en: 'Real-time inventory & stock management' },
        { id: 'Dukungan QRIS, kartu debit/kredit, & tunai', en: 'QRIS, debit/credit card, & cash support' },
        { id: 'Laporan penjualan & analitik bisnis', en: 'Sales reports & business analytics' },
        { id: 'Multi-outlet & multi-kasir terpusat', en: 'Centralized multi-outlet & multi-cashier' },
      ],
    },
    about: {
      id: 'Point of Sale Software & Device Lifetech memberikan solusi kasir terintegrasi untuk bisnis ritel, restoran, dan usaha lainnya. Dengan antarmuka yang intuitif, kasir dapat memproses transaksi lebih cepat dan akurat. Sistem kami terhubung secara real-time dengan manajemen inventori, sehingga stok selalu terupdate. Dukungan berbagai metode pembayaran — termasuk QRIS, kartu, dan dompet digital — memastikan pelanggan dapat bertransaksi dengan cara yang mereka inginkan.',
      en: 'Lifetech\'s Point of Sale Software & Device provides an integrated cashier solution for retail businesses, restaurants, and other businesses. With an intuitive interface, cashiers can process transactions faster and more accurately. Our system connects in real-time with inventory management, so stock is always up-to-date. Support for various payment methods — including QRIS, cards, and digital wallets — ensures customers can transact however they prefer.',
    },
    features: [
      {
        icon: 'shopping-cart',
        title: { id: 'Antarmuka Kasir Cepat', en: 'Fast Cashier Interface' },
        description: {
          id: 'UI yang dioptimalkan untuk kecepatan dengan shortcut keyboard, barcode scanner, dan layar sentuh.',
          en: 'UI optimized for speed with keyboard shortcuts, barcode scanner, and touchscreen support.',
        },
      },
      {
        icon: 'package',
        title: { id: 'Manajemen Inventori', en: 'Inventory Management' },
        description: {
          id: 'Pantau stok secara real-time, atur reorder point, dan kelola pembelian dari supplier dalam satu sistem.',
          en: 'Monitor stock in real-time, set reorder points, and manage supplier purchases in one system.',
        },
      },
      {
        icon: 'credit-card',
        title: { id: 'Multi-Payment Gateway', en: 'Multi-Payment Gateway' },
        description: {
          id: 'Terima pembayaran tunai, QRIS, kartu debit/kredit, transfer bank, dan e-wallet populer.',
          en: 'Accept cash, QRIS, debit/credit cards, bank transfers, and popular e-wallets.',
        },
      },
      {
        icon: 'bar-chart',
        title: { id: 'Laporan & Analitik', en: 'Reports & Analytics' },
        description: {
          id: 'Dashboard penjualan harian, bulanan, dan produk terlaris untuk pengambilan keputusan bisnis yang tepat.',
          en: 'Daily and monthly sales dashboards and best-selling products for informed business decision-making.',
        },
      },
      {
        icon: 'map-pin',
        title: { id: 'Manajemen Multi-Outlet', en: 'Multi-Outlet Management' },
        description: {
          id: 'Kelola seluruh cabang dan kasir dari satu dashboard terpusat dengan kontrol akses per outlet.',
          en: 'Manage all branches and cashiers from one centralized dashboard with per-outlet access control.',
        },
      },
      {
        icon: 'tag',
        title: { id: 'Promo & Loyalty Program', en: 'Promo & Loyalty Program' },
        description: {
          id: 'Buat promo diskon, voucher, dan program poin loyalitas untuk meningkatkan retensi pelanggan.',
          en: 'Create discount promos, vouchers, and loyalty point programs to improve customer retention.',
        },
      },
    ],
    brochureUrl: null,
    scheduleDemoUrl: '/contact',
  },
  {
    slug: 'digital-lending',
    title: 'Digital Lending Platforms',
    subtitle: {
      id: 'Platform pinjaman digital end-to-end untuk nasabah, dari pengajuan hingga pencairan secara otomatis.',
      en: 'An end-to-end digital lending platform for customers, from application to automated disbursement.',
    },
    category: 'multifinance',
    tags: ['Digital Lending', 'Multifinance', 'Loan', 'Fintech', 'BNPL'],
    hero: {
      overviewPoints: [
        { id: 'Pengajuan pinjaman 100% digital via mobile & web', en: '100% digital loan application via mobile & web' },
        { id: 'Credit scoring otomatis berbasis AI', en: 'AI-based automated credit scoring' },
        { id: 'Pencairan dana dalam hitungan menit', en: 'Fund disbursement in minutes' },
        { id: 'Integrasi e-KYC & Dukcapil', en: 'e-KYC & Dukcapil integration' },
        { id: 'Dashboard monitoring portofolio pinjaman', en: 'Loan portfolio monitoring dashboard' },
      ],
    },
    about: {
      id: 'Digital Lending Platform Lifetech adalah solusi pembiayaan digital yang memungkinkan perusahaan multifinance, bank, dan koperasi untuk menawarkan layanan pinjaman sepenuhnya secara digital. Dari proses pengajuan, verifikasi identitas (e-KYC), analisis kredit otomatis, persetujuan, hingga pencairan dana — semua dapat berjalan tanpa intervensi manual. Platform ini terintegrasi dengan biro kredit, Dukcapil, dan sistem pembayaran nasional untuk proses yang cepat dan akurat.',
      en: 'Lifetech\'s Digital Lending Platform is a digital financing solution that enables multifinance companies, banks, and cooperatives to offer fully digital loan services. From the application process, identity verification (e-KYC), automated credit analysis, approval, to fund disbursement — everything can run without manual intervention. The platform integrates with credit bureaus, Dukcapil, and national payment systems for a fast and accurate process.',
    },
    features: [
      {
        icon: 'smartphone',
        title: { id: 'Pengajuan Digital', en: 'Digital Application' },
        description: {
          id: 'Formulir pengajuan pinjaman berbasis mobile dan web yang sederhana dengan panduan langkah demi langkah.',
          en: 'Simple mobile and web-based loan application form with step-by-step guidance.',
        },
      },
      {
        icon: 'cpu',
        title: { id: 'AI Credit Scoring', en: 'AI Credit Scoring' },
        description: {
          id: 'Model scoring kredit berbasis AI yang menganalisis ratusan variabel untuk keputusan yang lebih akurat dan adil.',
          en: 'AI-based credit scoring model that analyzes hundreds of variables for more accurate and fair decisions.',
        },
      },
      {
        icon: 'user-check',
        title: { id: 'e-KYC & Verifikasi', en: 'e-KYC & Verification' },
        description: {
          id: 'Verifikasi identitas digital dengan OCR KTP, face matching liveness, dan integrasi Dukcapil.',
          en: 'Digital identity verification with KTP OCR, liveness face matching, and Dukcapil integration.',
        },
      },
      {
        icon: 'zap',
        title: { id: 'Pencairan Otomatis', en: 'Automated Disbursement' },
        description: {
          id: 'Pencairan dana otomatis ke rekening tujuan via BI-FAST setelah persetujuan, tanpa delay manual.',
          en: 'Automatic fund disbursement to the target account via BI-FAST after approval, without manual delays.',
        },
      },
      {
        icon: 'refresh-cw',
        title: { id: 'Manajemen Cicilan', en: 'Installment Management' },
        description: {
          id: 'Jadwal pembayaran otomatis, notifikasi jatuh tempo, dan opsi pembayaran melalui berbagai channel.',
          en: 'Automatic payment schedules, due date notifications, and payment options through various channels.',
        },
      },
      {
        icon: 'bar-chart',
        title: { id: 'Portfolio Dashboard', en: 'Portfolio Dashboard' },
        description: {
          id: 'Pantau seluruh portofolio pinjaman: NPL, tingkat pencairan, kolektabilitas, dan tren performa kredit.',
          en: 'Monitor the entire loan portfolio: NPL, disbursement rate, collectability, and credit performance trends.',
        },
      },
    ],
    brochureUrl: null,
    scheduleDemoUrl: '/contact',
  },
];
