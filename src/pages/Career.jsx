import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CAREER_I18N } from '../data/i18n';
import { CAREER_ROLES } from '../data/about';

const JOB_POSTINGS = [
  {
    id: "account-manager",
    title: {
      id: "Account Manager",
      en: "Account Manager"
    },
    badges: {
      id: ["Full-time", "On-site", "Pengalaman IT diutamakan"],
      en: ["Full-time", "On-site", "IT Experience Preferred"]
    },
    subjectFormat: "(Position)_(Name)_(Domicile)",
    emailSubject: "Account Manager_Name_Domicile",
    description: {
      id: [
        "Bekerja sama dengan tim sales dan marketing untuk menentukan metode sales",
        "Betemu dengan klien untuk melakukan direct selling",
        "Memperkenalkan dan menjelaskan produk kepada klien serta presentasi awal saat memperkenalkan company profile",
        "Melakukan follow up dan negosiasi terhadap klien",
        "Membuat laporan dan evaluasi terhadap hasil follow up",
        "Menjalin hubungan baik dengan klien",
        "Meningkatkan penjualan agar target tercapai",
        "Membuat budgeting untuk spesifik project yang sedang dijalankan",
        "Mencari prospect baru dan peluang bisnis yang potensial",
        "Bekerja sama dengan presales untuk mengatur jadwal presentasi ke klien",
        "Koordinasi dengan principle terkait project yang sedang berjalan"
      ],
      en: [
        "Collaborate with sales and marketing teams to determine sales methods",
        "Meet with clients to perform direct selling",
        "Introduce and explain products to clients, and deliver initial company profile presentations",
        "Perform follow-up and negotiations with clients",
        "Prepare reports and evaluations of follow-up results",
        "Maintain good relationships with clients",
        "Increase sales to achieve targets",
        "Create budgets for specific ongoing projects",
        "Identify new prospects and potential business opportunities",
        "Collaborate with pre-sales to arrange client presentation schedules",
        "Coordinate with principles regarding ongoing projects"
      ]
    },
    qualifications: {
      id: [
        "Memiliki pengalaman min. 1 tahun",
        "Pengalaman di bidang IT (lebih diutamakan)",
        "Perempuan (diutamakan)",
        "Lulusan relevan dengan bidang pekerjaan minimal S1",
        "Dapat mengoperasikan Ms. Office",
        "Dapat berbahasa inggris",
        "Dapat Menajemen waktu yang baik",
        "Memiliki komunikasi yang baik",
        "Dapat bekerja secara tim maupun individu",
        "Memiliki relasi kerja yang baik"
      ],
      en: [
        "Minimum 1 year of experience",
        "Experience in the IT field (preferred)",
        "Female (preferred)",
        "Bachelor's degree (S1) relevant to the field of work",
        "Proficient in operating MS Office",
        "Proficient in English",
        "Good time management skills",
        "Good communication skills",
        "Able to work in a team or individually",
        "Has good working relationships"
      ]
    }
  },
  {
    id: "backend-developer",
    title: {
      id: "Backend Developer - Lifetech",
      en: "Backend Developer - Lifetech"
    },
    badges: {
      id: ["Full-time", "Hybrid / On-site", "Join Cepat"],
      en: ["Full-time", "Hybrid / On-site", "Quick Join"]
    },
    subjectFormat: "(Position)_(Name)_(Domicile)",
    emailSubject: "Backend Developer_Name_Domicile",
    description: {
      id: [
        "Mendesain, mengembangkan, dan memelihara aplikasi backend yang andal, aman, dan berkinerja tinggi menggunakan Node.js dan Express.js.",
        "Menulis kode yang bersih, terstruktur, dan maintainable dengan memanfaatkan keunggulan TypeScript.",
        "Mengelola, mengoptimalkan, dan merancang kueri database SQL untuk memastikan responsivitas data.",
        "Mengimplementasikan integrasi database dan manajemen model menggunakan Sequelize ORM.",
        "Membangun dan mengintegrasikan RESTful API untuk mendukung kebutuhan aplikasi pihak frontend atau integrasi sistem lain.",
        "Melakukan identifikasi, debugging, dan penyelesaian masalah teknis pada lingkungan development maupun production.",
        "Bekerja sama dengan tim lintas fungsi untuk memahami kebutuhan bisnis dan menerjemahkannya ke dalam solusi teknis."
      ],
      en: [
        "Design, develop, and maintain reliable, secure, and high-performance backend applications using Node.js and Express.js.",
        "Write clean, structured, and maintainable code leveraging the benefits of TypeScript.",
        "Manage, optimize, and design SQL database queries to ensure data responsiveness.",
        "Implement database integration and model management using Sequelize ORM.",
        "Build and integrate RESTful APIs to support frontend application needs or other system integrations.",
        "Identify, debug, and resolve technical issues in both development and production environments.",
        "Collaborate with cross-functional teams to understand business requirements and translate them into technical solutions."
      ]
    },
    qualifications: {
      id: [
        "Memahami Node JS (Wajib)",
        "Memahami Expres JS (Wajib)",
        "Memahami SQL (Wajib)",
        "Sequelize ORM (Wajib)",
        "Memahami Typescript (Wajib)",
        "Dibutuhkan dapat bergabung atau join cepat"
      ],
      en: [
        "Proficient in Node.js (Required)",
        "Proficient in Express.js (Required)",
        "Proficient in SQL (Required)",
        "Proficient in Sequelize ORM (Required)",
        "Proficient in TypeScript (Required)",
        "Ability to join immediately is required"
      ]
    }
  },
  {
    id: "general-admin",
    title: {
      id: "General Admin",
      en: "General Admin"
    },
    badges: {
      id: ["Full-time", "On-site", "Min. SMK"],
      en: ["Full-time", "On-site", "Min. SMK"]
    },
    subjectFormat: "(Position)_(Name)_(Domicile)",
    emailSubject: "General Admin_Name_Domicile",
    description: {
      id: [
        "Melakukan tugas administrasi terkait rekrutmen.",
        "Mengurus administrasi terkait penerimaan karyawan baru.",
        "Mengelola dan memelihara catatan karyawan, termasuk data pribadi, riwayat pekerjaan, dan informasi lainnya yang relevan.",
        "Mengatur, menyimpan dan mencetak dokumen perusahaan sesuai kebutuhan",
        "Dapat mengurus agenda kantor"
      ],
      en: [
        "Perform administrative tasks related to recruitment.",
        "Handle administration related to new employee onboarding.",
        "Manage and maintain employee records, including personal data, work history, and other relevant information.",
        "Organize, store, and print company documents as needed.",
        "Capable of managing office agendas."
      ]
    },
    qualifications: {
      id: [
        "Pendidikan Minimal SMK / sederajatnya",
        "Pengalaman kerja sebagai Administrasi selama 1 tahun",
        "Memiliki ketelitian tinggi",
        "Mampu mengoperasikan microsoft office",
        "Memilki komunikasi yang baik",
        "Memiliki kemampuan manajemen waktu yang baik"
      ],
      en: [
        "Minimum education SMK / equivalent",
        "1 year of work experience in administration",
        "High attention to detail",
        "Proficient in operating Microsoft Office",
        "Good communication skills",
        "Good time management skills"
      ]
    }
  },
  {
    id: "marketing",
    title: {
      id: "Marketing",
      en: "Marketing"
    },
    badges: {
      id: ["Full-time", "On-site / Hybrid", "Min. S1/D3"],
      en: ["Full-time", "On-site / Hybrid", "Min. S1/D3"]
    },
    subjectFormat: "(Position)_(Name)_(Domicile)",
    emailSubject: "Marketing_Name_Domicile",
    description: {
      id: [
        "Mampu membuat planning dan menjalankan digital marketing campaigns.",
        "Mampu membuat copywriting untuk sosial media, landing page dan materi promosi.",
        "Mampu mengumpulkan wawasan (insights) mengenai tren pasar, analisis pesaing, dan perilaku audiens",
        "Membantu memantau dan melaporkan metrik pemasaran harian (media sosial & iklan).",
        "Mampu dan memahami SEO untuk visibility online"
      ],
      en: [
        "Able to plan and run digital marketing campaigns.",
        "Able to create copywriting for social media, landing pages, and promotional materials.",
        "Able to gather insights on market trends, competitor analysis, and audience behavior.",
        "Assist in monitoring and reporting daily marketing metrics (social media & ads).",
        "Able to understand and implement SEO for online visibility."
      ]
    },
    qualifications: {
      id: [
        "Pendidikan minimal S1/D3",
        "Familiar dengan tren sosial media dan basic digital marketing tools",
        "Memahami copywriting, creative thinking, memiliki skill komunikasi yang baik"
      ],
      en: [
        "Minimum education S1/D3",
        "Familiar with social media trends and basic digital marketing tools",
        "Understands copywriting, creative thinking, and possesses good communication skills"
      ]
    }
  }
];

export default function Career() {
  const { lang } = useApp();
  const t = (key) => CAREER_I18N[lang]?.[key] ?? key;
  const [openIndex, setOpenIndex] = useState(0); // Open the first posting by default

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const getMailtoUrl = (post) => {
    const subject = encodeURIComponent(post.emailSubject);
    const bodyText = lang === 'id' 
      ? `Halo Tim Rekrutmen Lifetech,\n\nSaya tertarik untuk melamar posisi ${post.title.id}.\n\nBerikut terlampir CV dan portofolio saya.\n\nSalam,\n[Nama Anda]\n[Domisili]`
      : `Hello Lifetech Recruitment Team,\n\nI am interested in applying for the ${post.title.en} position.\n\nPlease find attached my CV and portfolio.\n\nBest regards,\n[Your Name]\n[Your Domicile]`;
    return `mailto:recruitment@lifetech.co.id?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  };

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="pad">
        <div className="wrap career-grid">
          <div>
            <span className="eyebrow">{t('career_eyebrow')}</span>
            <h1 style={{ marginTop: '14px', fontSize: 'clamp(28px,3.6vw,44px)' }}>{t('career_title')}</h1>
            <p className="sec-sub" style={{ marginTop: '14px' }}>{t('career_sub')}</p>
            <a href="mailto:recruitment@lifetech.co.id" className="btn btn-ghost" style={{ marginTop: '26px' }}>
              {t('career_cta')}
            </a>
          </div>
          <div className="chips">
            {CAREER_ROLES.map(role => (
              <span key={role} className="chip">{role}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== JOB LISTINGS SECTION ===== */}
      <section className="pad bg-alt" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">
              {lang === 'id' ? 'Lowongan Kerja' : 'We Are Hiring'}
            </span>
            <h2 style={{ marginTop: '14px', fontSize: 'clamp(24px,3vw,36px)' }}>
              {lang === 'id' ? 'Bergabunglah Bersama Tim Kami' : 'Find Your Opportunity'}
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '16px', marginTop: '32px' }}>
            {JOB_POSTINGS.map((post, idx) => {
              const isOpen = openIndex === idx;
              const titleText = lang === 'id' ? post.title.id : post.title.en;
              const activeBadges = lang === 'id' ? post.badges.id : post.badges.en;
              const descriptions = lang === 'id' ? post.description.id : post.description.en;
              const qualifications = lang === 'id' ? post.qualifications.id : post.qualifications.en;

              return (
                <div
                  key={post.id}
                  className="vm-card"
                  style={{
                    padding: '24px 30px',
                    borderColor: isOpen ? 'var(--green)' : 'var(--line)',
                    transition: 'all 0.3s ease',
                    boxShadow: isOpen ? '0 10px 30px -10px rgba(15,143,95,0.08)' : 'none',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  {/* Header Row */}
                  <div
                    onClick={() => toggleAccordion(idx)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      userSelect: 'none'
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <h3 style={{ fontSize: '18px', fontWeight: 600, color: isOpen ? 'var(--green)' : 'var(--ink)', transition: 'color 0.25s ease' }}>
                        {titleText}
                      </h3>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {activeBadges.map((badge, bIdx) => (
                          <span
                            key={bIdx}
                            className="insight-badge"
                            style={{
                              fontSize: '11px',
                              textTransform: 'none',
                              letterSpacing: 'normal',
                              padding: '3px 9px',
                              borderColor: isOpen ? 'rgba(15,143,95,0.3)' : 'var(--line)',
                              color: isOpen ? 'var(--green)' : 'var(--muted)',
                              transition: 'all 0.25s ease'
                            }}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ paddingLeft: '16px' }}>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        style={{
                          width: '20px',
                          height: '20px',
                          transition: 'transform 0.3s ease',
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          color: isOpen ? 'var(--green)' : 'var(--muted)'
                        }}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div
                    style={{
                      maxHeight: isOpen ? '2000px' : '0px',
                      overflow: 'hidden',
                      transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                      opacity: isOpen ? 1 : 0
                    }}
                  >
                    <hr style={{ border: 'none', borderTop: '1px solid var(--line)', margin: '20px 0' }} />

                    {/* Columns Grid */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '32px',
                        marginBottom: '32px'
                      }}
                    >
                      {/* Description List */}
                      <div>
                        <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
                          {lang === 'id' ? 'Deskripsi Pekerjaan' : 'Job Description'}
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
                          {descriptions.map((desc, itemIdx) => (
                            <li key={itemIdx} style={{ display: 'flex', gap: '10px', fontSize: '14px', color: 'var(--ink-soft)', lineHeight: '1.5' }}>
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--green)"
                                strokeWidth="2.5"
                                style={{ width: '14px', height: '14px', flexShrink: 0, marginTop: '4px' }}
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Qualifications List */}
                      <div>
                        <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
                          {lang === 'id' ? 'Kualifikasi' : 'Qualifications'}
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
                          {qualifications.map((qual, itemIdx) => (
                            <li key={itemIdx} style={{ display: 'flex', gap: '10px', fontSize: '14px', color: 'var(--ink-soft)', lineHeight: '1.5' }}>
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--green)"
                                strokeWidth="2.5"
                                style={{ width: '14px', height: '14px', flexShrink: 0, marginTop: '4px' }}
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                              <span>{qual}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Apply Card */}
                    <div
                      style={{
                        padding: '20px 24px',
                        background: 'var(--bg-alt)',
                        border: '1px solid var(--line)',
                        borderRadius: '12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '16px'
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                          {lang === 'id' ? 'Kirim CV & Portofolio ke:' : 'Send CV & Portfolio to:'}
                        </span>
                        <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)' }}>
                          recruitment@lifetech.co.id
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                          Format: <code style={{ background: 'var(--line)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace', fontSize: '11px', color: 'var(--ink)' }}>{post.subjectFormat}</code>
                        </span>
                      </div>

                      <a href={getMailtoUrl(post)} className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '13px' }}>
                        <span>{lang === 'id' ? 'Kirim Lamaran' : 'Apply Now'}</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '14px', height: '14px' }}>
                          <line x1="22" y1="2" x2="11" y2="13"/>
                          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
