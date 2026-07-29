// ========== DEPRECATED: Static solutions data ==========
// This file is kept for reference only.
// WordPress Headless CMS is now the source of truth for solutions data.
//
// ACF Field Group: "Solutions Fields" (Enhanced Repeater plugin compatible)
// Structure:
//   section_eyebrow (Text)
//   section_title (Text)
//   section_sub (Text Area)
//   banking_solution (Group) - see Solutions.jsx for full structure
//   multifinance_solution (Group)
//   insurance_solution (Group)
//   regtech_solution (Group)
//   blockchain_solution (Group)
//   enterprise_solution (Group)
//
// Use WordPress API: GET /wp-json/wp/v2/pages?slug=solutions&_fields=acf
// For more details, see src/pages/Solutions.jsx

export const SOLUTIONS = [
  {key:'banking', id:'Perbankan', en:'Banking', items:[
    {name:'ATM Multivendor Software', id:'Mengelola ATM dari berbagai vendor dalam satu platform terpusat.', en:'Manage ATMs from multiple vendors through one centralized platform.'},
    {name:'Core Banking System', id:'Tulang punggung operasional bank: rekening, transaksi, dan pelaporan dalam satu sistem.', en:'The operational backbone of a bank — accounts, transactions, and reporting in one system.'},
    {name:'Transaction Switch Solution', id:'Menghubungkan dan merutekan transaksi antar-jaringan pembayaran secara real-time.', en:'Connects and routes transactions across payment networks in real time.'},
    {name:'Digital Asset', id:'Mengelola kepemilikan dan transaksi aset digital secara aman.', en:'Manages ownership and transactions of digital assets securely.'},
    {name:'ISO20022 Solution', id:'Standarisasi pesan finansial sesuai format global ISO 20022.', en:'Standardizes financial messaging to the global ISO 20022 format.'},
    {name:'ATM Management Solution', id:'Pemantauan kondisi dan ketersediaan jaringan ATM secara real-time.', en:'Real-time monitoring of ATM network health and availability.'},
    {name:'Digital Payment Solution', id:'Memproses pembayaran digital lintas kanal dengan aman dan cepat.', en:'Processes digital payments across channels, securely and fast.'},
    {name:'GRC & Quality Management Solution', id:'Mengelola tata kelola, risiko, kepatuhan, dan mutu dalam satu kerangka.', en:'Manages governance, risk, compliance, and quality in one framework.'},
    {name:'Card Management System Solution', id:'Mengelola siklus hidup kartu, dari penerbitan hingga pemblokiran.', en:'Manages the full card lifecycle, from issuance to blocking.'},
    {name:'Islamic Banking Solution', id:'Sistem perbankan yang dirancang sesuai prinsip syariah.', en:'Banking system built around Sharia-compliant principles.'},
    {name:'Middleware Solution', id:'Menjembatani integrasi antar-sistem perbankan yang berbeda.', en:'Bridges integration between different banking systems.'},
    {name:'Digital Banking Solution', id:'Layanan perbankan digital yang dapat diakses nasabah kapan saja.', en:'Digital banking services accessible to customers anytime.'},
    {name:'Merchant Monitoring System', id:'Memantau aktivitas transaksi merchant untuk mendeteksi anomali.', en:'Monitors merchant transaction activity to detect anomalies.'}
  ]},
  {key:'multifinance', id:'Multi Finance', en:'Multi Finance', items:[
    {name:'Credit Scoring and Risk', id:'Menilai kelayakan kredit dan risiko calon peminjam.', en:'Assesses credit eligibility and risk for prospective borrowers.'},
    {name:'Collections', id:'Mengelola proses penagihan piutang secara terstruktur.', en:'Manages the debt collection process in a structured way.'},
    {name:'Loan Origination System', id:'Mengotomasi proses pengajuan hingga persetujuan pinjaman.', en:'Automates the loan process from application to approval.'},
    {name:'Digital Lending Platforms', id:'Platform pinjaman digital end-to-end untuk nasabah.', en:'An end-to-end digital lending platform for customers.'},
    {name:'Loan Management System', id:'Mengelola siklus hidup pinjaman setelah pencairan.', en:'Manages the loan lifecycle after disbursement.'},
    {name:'Customer Relationship Management (CRM)', id:'Mengelola relasi dan interaksi dengan nasabah pembiayaan.', en:'Manages relationships and interactions with financing customers.'},
    {name:'Buy Now Pay Later (BNPL) Solution', id:'Solusi cicilan tanpa kartu kredit di titik transaksi.', en:'Installment solution at checkout, without a credit card.'}
  ]},
  {key:'insurance', id:'Asuransi', en:'Insurance', items:[
    {name:'Core Insurance System (CIS)', id:'Fondasi operasional perusahaan asuransi, dari polis hingga klaim.', en:'The operational foundation of an insurer, from policy to claim.'},
    {name:'Actuarial Software', id:'Mendukung perhitungan risiko dan premi secara aktuaria.', en:'Supports actuarial risk and premium calculations.'},
    {name:'Claims Management System (CMS)', id:'Mengelola proses klaim dari pengajuan hingga pembayaran.', en:'Manages the claims process from filing to payout.'},
    {name:'Fraud Detection System', id:'Mendeteksi anomali transaksi untuk mencegah kerugian akibat fraud.', en:'Detects transaction anomalies to prevent fraud losses.'},
    {name:'Policy Administration System (PAS)', id:'Mengelola penerbitan dan administrasi polis asuransi.', en:'Manages the issuance and administration of insurance policies.'},
    {name:'Mobile Insurance App', id:'Akses layanan asuransi bagi nasabah melalui aplikasi mobile.', en:'Gives policyholders access to insurance services via a mobile app.'},
    {name:'Underwriting System', id:'Mendukung proses penilaian dan persetujuan risiko pertanggungan.', en:'Supports risk assessment and underwriting approval.'},
    {name:'Reinsurance Management System', id:'Mengelola perjanjian dan eksposur reasuransi.', en:'Manages reinsurance agreements and exposure.'},
    {name:'Customer Relationship Management (CRM)', id:'Mengelola relasi dan layanan terhadap nasabah asuransi.', en:'Manages relationships and service for policyholders.'},
    {name:'E-Policy System', id:'Penerbitan polis asuransi secara digital dan paperless.', en:'Issues insurance policies digitally, without paper.'}
  ]},
  {key:'regtech', id:'Regtech', en:'Regtech', items:[
    {name:'Compliance Management System (CMS)', id:'Memantau dan mengelola kepatuhan terhadap regulasi yang berlaku.', en:'Monitors and manages compliance with applicable regulations.'},
    {name:'Anti-Money Laundering (AML) Software', id:'Memantau transaksi mencurigakan sesuai standar OJK dan Bank Indonesia.', en:'Monitors suspicious transactions per OJK and Bank Indonesia standards.'},
    {name:'Electronic KYC (E-KYC)', id:'Verifikasi identitas nasabah secara digital dan cepat.', en:'Verifies customer identity digitally and quickly.'},
    {name:'Transaction Monitoring Systems', id:'Memantau pola transaksi untuk mendeteksi aktivitas tidak wajar.', en:'Monitors transaction patterns to flag unusual activity.'},
    {name:'Risk & Compliance Analytics', id:'Analitik data untuk mendukung keputusan risiko dan kepatuhan.', en:'Data analytics that support risk and compliance decisions.'},
    {name:'Governance, Risk & Compliance (GRC)', id:'Kerangka terpadu untuk tata kelola, risiko, dan kepatuhan.', en:'An integrated framework for governance, risk, and compliance.'},
    {name:'Electronic KYB (E-KYB)', id:'Verifikasi identitas dan legalitas badan usaha secara digital.', en:'Verifies business entity identity and legality digitally.'},
    {name:'Digital Identity Verification', id:'Memastikan keaslian identitas pengguna secara digital.', en:'Confirms genuine user identity digitally.'},
    {name:'Audit and Compliance Automation Tools', id:'Mengotomasi proses audit dan pelaporan kepatuhan.', en:'Automates audit and compliance reporting processes.'},
    {name:'E-Signature and Document Management System', id:'Tanda tangan digital dan pengelolaan dokumen dalam satu sistem.', en:'Digital signatures and document management in one system.'},
    {name:'Tax Compliance Solutions', id:'Mendukung perhitungan dan pelaporan pajak sesuai regulasi.', en:'Supports tax calculation and reporting per regulation.'}
  ]},
  {key:'blockchain', id:'Blockchain', en:'Blockchain', items:[
    {name:'Digital Asset', id:'Mengelola kepemilikan dan transaksi aset digital secara aman.', en:'Manages ownership and transactions of digital assets securely.'},
    {name:'CBDC', id:'Mendukung infrastruktur mata uang digital bank sentral.', en:'Supports central bank digital currency infrastructure.'},
    {name:'Financial Crime AI', id:'AI untuk mendeteksi pola kejahatan finansial secara proaktif.', en:'AI that proactively detects financial crime patterns.'},
    {name:'Cryptocurrency', id:'Infrastruktur transaksi dan penyimpanan aset kripto.', en:'Infrastructure for cryptocurrency transactions and storage.'}
  ]},
  {key:'enterprise', id:'Enterprise', en:'Enterprise', items:[
    {name:'HR & Payroll System', id:'Otomasi penggajian, kehadiran, dan administrasi SDM.', en:'Automates payroll, attendance, and HR administration.'},
    {name:'Customer Relationship Management (CRM)', id:'Mengelola relasi pelanggan dan siklus penjualan.', en:'Manages customer relationships and the sales cycle.'},
    {name:'Point of Sale (POS) Software & Device', id:'Perangkat lunak dan perangkat kasir untuk transaksi ritel.', en:'Cashier software and devices for retail transactions.'},
    {name:'Search Engine Optimization (SEO)', id:'Optimasi visibilitas digital di mesin pencari.', en:'Optimizes digital visibility in search engines.'},
    {name:'Robotic Implementation', id:'Otomasi proses bisnis melalui implementasi robotika.', en:'Automates business processes through robotics implementation.'},
    {name:'Document Management System', id:'Digitalisasi dan pengelolaan dokumen dengan kontrol akses.', en:'Digitizes and manages documents with access control.'},
    {name:'Property & Tenant Management Solution', id:'Mengelola sewa, tagihan, dan layanan penyewa properti.', en:'Manages leasing, billing, and tenant services for property.'}
  ]}
];

export const SERVICE_MGMT = [
  'Strategic Consulting & Planning','IT Strategy Consulting','IT Architecture Consulting',
  'Cloud Management Services','Infrastructure Management','Business Continuity Management',
  'IT Security & Compliance','Disaster Recovery Planning','Training & Skill Development',
  'Quality Management Consultancy'
];
