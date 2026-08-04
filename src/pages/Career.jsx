import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';

// const WP_BASE = 'http://localhost/wordpress/wp-json/wp/v2';
const WP_BASE = import.meta.env.VITE_WP_BASE;

async function fetchCareerPage(langCode) {
  const slug = langCode === 'en' ? 'career-en' : 'career';
  const url = `${WP_BASE}/pages?slug=${slug}&_fields=acf&t=${Date.now()}`;
  
  console.log(`[Career] Fetching page: ${url}`);
  
  const res = await fetch(url);
  console.log(`[Career] Response status: ${res.status}`);
  
  if (!res.ok) {
    const text = await res.text();
    console.error(`[Career] Error response:`, text);
    throw new Error(`HTTP ${res.status} fetching ${slug}`);
  }
  
  const data = await res.json();
  console.log(`[Career] Data received for ${slug}:`, data);
  
  if (!data?.length) {
    console.error(`[Career] No page found with slug: ${slug}`);
    console.error(`[Career] Make sure the page is published and slug is exactly "career" or "career-en"`);
    throw new Error(`Page "${slug}" not found. Check if page exists and is published.`);
  }
  
  console.log(`[Career] Successfully loaded: ${slug}`);
  return data[0];
}

export default function Career() {
  const { lang } = useApp();
  const [openIndex, setOpenIndex] = useState(0);
  const [wpBoth, setWpBoth] = useState({ id: null, en: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Fetch both languages in parallel
  useEffect(() => {
    let cancelled = false;
    const fetchBoth = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch both, but don't fail if one doesn't exist
        let idData = null;
        let enData = null;
        
        try {
          idData = await fetchCareerPage('id');
        } catch (err) {
          console.warn('[Career] Indonesian page not found, will use fallbacks');
        }
        
        try {
          enData = await fetchCareerPage('en');
        } catch (err) {
          console.warn('[Career] English page not found, will use fallbacks');
        }
        
        if (!cancelled) {
          setWpBoth({ id: idData, en: enData });
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
          console.error('[Career] WP fetch error:', err);
        }
      }
    };
    fetchBoth();
    return () => { cancelled = true; };
  }, []);

  const acf = wpBoth[lang]?.acf ?? null;
  const getACF = useCallback((key) => {
    if (!acf) return null;
    const parts = key.split('.');
    let result = acf;
    for (const part of parts) {
      if (result == null) return null;
      result = result[part];
    }
    return result ?? null;
  }, [acf]);

  const getMailtoUrl = (post) => {
    const subject = encodeURIComponent(post.emailSubject || '');
    const bodyText = lang === 'id' 
      ? `Halo Tim Rekrutmen Lifetech,\n\nSaya tertarik untuk melamar posisi ${post.jobTitle}.\n\nBerikut terlampir CV dan portofolio saya.\n\nSalam,\n[Nama Anda]\n[Domisili]`
      : `Hello Lifetech Recruitment Team,\n\nI am interested in applying for the ${post.jobTitle} position.\n\nPlease find attached my CV and portfolio.\n\nBest regards,\n[Your Name]\n[Your Domicile]`;
    return `mailto:recruitment@lifetech.co.id?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  };

  // Debug console
  useEffect(() => {
    if (acf) {
      console.log('[Career] ACF Data:', acf);
      console.log('[Career] career_roles:', getACF('career_roles'));
      console.log('[Career] job_postings:', getACF('job_postings'));
    }
  }, [acf, getACF]);

  // Helper to split text by newlines into array
  const splitLines = (text) => {
    if (!text) return [];
    return text.split('\n').filter(line => line.trim() !== '');
  };

  // Skeleton helper
  const Sk = ({ w = '100%', h = '18px', mb = '0', r = '4px' }) => (
    <div className="skeleton" style={{ width: w, height: h, marginBottom: mb, borderRadius: r }} />
  );

  // Get job postings from ACF
  const jobPostings = getACF('job_postings') || [];
  const careerRolesRepeater = getACF('career_roles') || [];
  const careerRoles = careerRolesRepeater.map(role => role.career_name).filter(Boolean);

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="pad">
        <div className="wrap career-grid">
          <div>
            {loading ? (
              <>
                <Sk w="80px" h="13px" mb="14px" />
                <Sk w="70%" h="40px" mb="0" r="6px" />
                <Sk w="90%" h="18px" mb="14px" r="4px" />
                <Sk w="140px" h="44px" r="8px" />
              </>
            ) : (
              <>
                <span className="eyebrow">{getACF('career_eyebrow')}</span>
                <h1 style={{ marginTop: '14px', fontSize: 'clamp(28px,3.6vw,44px)' }}>{getACF('career_title')}</h1>
                <p className="sec-sub" style={{ marginTop: '14px' }}>{getACF('career_subtitle')}</p>
                <a href="mailto:recruitment@lifetech.co.id" className="btn btn-ghost" style={{ marginTop: '26px' }}>
                  {getACF('career_cta_text')}
                </a>
              </>
            )}
          </div>
          <div className="chips">
            {loading ? (
              <>
                <Sk w="80px" h="32px" r="16px" />
                <Sk w="100px" h="32px" r="16px" />
                <Sk w="70px" h="32px" r="16px" />
              </>
            ) : (
              careerRoles.map((role, idx) => (
                <span key={idx} className="chip">{role}</span>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ===== JOB LISTINGS SECTION ===== */}
      <section className="pad bg-alt" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            {loading ? (
              <>
                <Sk w="140px" h="13px" mb="12px" />
                <Sk w="55%" h="32px" r="6px" />
              </>
            ) : (
              <>
                <span className="eyebrow">
                  {getACF('job_section_eyebrow')}
                </span>
                <h2 style={{ marginTop: '14px', fontSize: 'clamp(24px,3vw,36px)' }}>
                  {getACF('job_section_title')}
                </h2>
              </>
            )}
          </div>

          <div style={{ display: 'grid', gap: '16px', marginTop: '32px' }}>
            {loading ? (
              <>
                <Sk w="100%" h="120px" r="12px" />
                <Sk w="100%" h="120px" r="12px" />
                <Sk w="100%" h="120px" r="12px" />
              </>
            ) : (
              jobPostings.map((post, idx) => {
              const isOpen = openIndex === idx;
              const titleText = getACF(`job_postings.${idx}.job_title`) || '';
              const badges = splitLines(getACF(`job_postings.${idx}.job_badges`) || '');
              const descriptions = splitLines(getACF(`job_postings.${idx}.job_description`) || '');
              const qualifications = splitLines(getACF(`job_postings.${idx}.job_qualifications`) || '');
              const emailSubject = getACF(`job_postings.${idx}.email_subject_format`) || '';
              const emailAddress = getACF(`job_postings.${idx}.email_address`) || 'recruitment@lifetech.co.id';
              
              return (
                <div
                  key={idx}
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
                        {badges.map((badge, bIdx) => (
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
                          {emailAddress}
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                          Format: <code style={{ background: 'var(--line)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace', fontSize: '11px', color: 'var(--ink)' }}>{emailSubject}</code>
                        </span>
                      </div>

                      <a href={`mailto:${emailAddress}?subject=${encodeURIComponent(emailSubject)}`} className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '13px' }}>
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
            }))}
          </div>
        </div>
      </section>
    </>
  );
}
