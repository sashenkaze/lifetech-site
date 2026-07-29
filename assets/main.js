/* ============ COMMON I18N (nav, footer, shared labels) ============ */
const COMMON_I18N = {
  id: {
    nav_home:'Home', nav_about:'About', nav_blog:'Blog', nav_career:'Career', nav_contact:'Contact',
    nav_solutions:'Solutions', nav_beetpos:'BeetPOS', nav_beettix:'BeetTIX', nav_contactus:'Contact Us',
    footer_tag:'PT Lifetech Tanpa Batas — Solusi IT untuk perbankan, finansial, dan enterprise.',
    footer_nav_label:'Navigasi', footer_connect_label:'Hubungi', footer_copyright:'© 2026 PT Lifetech Tanpa Batas.'
  },
  en: {
    nav_home:'Home', nav_about:'About', nav_blog:'Blog', nav_career:'Career', nav_contact:'Contact',
    nav_solutions:'Solutions', nav_beetpos:'BeetPOS', nav_beettix:'BeetTIX', nav_contactus:'Contact Us',
    footer_tag:'PT Lifetech Tanpa Batas — IT solutions for banking, finance and enterprise.',
    footer_nav_label:'Navigate', footer_connect_label:'Connect', footer_copyright:'© 2026 PT Lifetech Tanpa Batas.'
  }
};

/* Each page defines window.PAGE_I18N = { id:{...}, en:{...} } before loading this file (optional) */
const PAGE_DICT = (typeof PAGE_I18N !== 'undefined') ? PAGE_I18N : { id:{}, en:{} };
const I18N = {
  id: Object.assign({}, COMMON_I18N.id, PAGE_DICT.id || {}),
  en: Object.assign({}, COMMON_I18N.en, PAGE_DICT.en || {})
};

let currentLang = 'id';

function applyLang(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(I18N[lang][key] !== undefined) el.textContent = I18N[lang][key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{
    const key = el.getAttribute('data-i18n-html');
    if(I18N[lang][key] !== undefined) el.innerHTML = I18N[lang][key];
  });
  try{ localStorage.setItem('lt-lang', lang); }catch(e){}
  if(typeof onLangChange === 'function') onLangChange(lang);
}

function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  try{ localStorage.setItem('lt-theme', theme); }catch(e){}
}

/* ============ RENDER HELPERS ============ */
function renderChips(containerId, list){
  const el = document.getElementById(containerId);
  if(!el) return;
  el.innerHTML = '';
  list.forEach(t=>{
    const s = document.createElement('span');
    s.className = 'chip';
    s.textContent = t;
    el.appendChild(s);
  });
}

/* ============ INIT WIRED ON DOM READY ============ */
document.addEventListener('DOMContentLoaded', function(){
  /* language toggle (single flag icon button) */
  const langToggle = document.getElementById('langToggle');
  if(langToggle){
    langToggle.addEventListener('click', ()=>{
      const next = document.documentElement.lang === 'en' ? 'id' : 'en';
      applyLang(next);
    });
  }

  /* theme toggle */
  const themeToggle = document.getElementById('themeToggle');
  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* nav overlay */
  const burger = document.getElementById('burgerBtn');
  const overlay = document.getElementById('navOverlay');
  if(burger && overlay){
    burger.addEventListener('click', ()=>{
      const open = overlay.classList.toggle('open');
      burger.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
    });
    overlay.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=>{
      overlay.classList.remove('open'); burger.classList.remove('open'); document.body.classList.remove('menu-open');
    }));
  }

  /* mark current page in nav */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-quick a, .nav-overlay a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path || (path === '' && href === 'index.html')){
      a.setAttribute('aria-current','page');
    }
  });

  /* demo RFP form */
  const rfpForm = document.getElementById('rfpForm');
  if(rfpForm){
    rfpForm.addEventListener('submit', function(e){
      e.preventDefault();
      const note = document.getElementById('formNote');
      if(note){
        note.textContent = currentLang === 'id' ? 'Terima kasih — pesan Anda telah dicatat pada tampilan demo ini.' : 'Thanks — your message has been captured in this demo view.';
        note.style.color = 'var(--green)';
      }
    });
  }

  /* apply saved preferences, then let the page render its own dynamic content */
  let savedTheme = 'light', savedLang = 'id';
  try{ savedTheme = localStorage.getItem('lt-theme') || 'light'; }catch(e){}
  try{ savedLang = localStorage.getItem('lt-lang') || 'id'; }catch(e){}
  applyTheme(savedTheme);
  applyLang(savedLang);

  if(typeof initPage === 'function') initPage();
});
