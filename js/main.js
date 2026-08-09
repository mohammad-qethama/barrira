/* ============================================================
   Shared behavior across all pages.
   ============================================================ */

/* ---- small inline icon set (no external icon library) ---- */
const ICON = {
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`
};

/* ---- product visuals: simple geometric SVGs, no external images ---- */
const VISUAL = {
  boom: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
    <rect class="base" x="12" y="20" width="20" height="90" rx="2"/>
    <g transform="translate(22,30)">
      <rect x="0" y="0" width="120" height="12" rx="2" fill="var(--white)"/>
      <rect x="0" y="0" width="18" height="12" fill="var(--signal)"/>
      <rect x="30" y="0" width="18" height="12" fill="var(--signal)"/>
      <rect x="60" y="0" width="18" height="12" fill="var(--signal)"/>
      <rect x="90" y="0" width="18" height="12" fill="var(--signal)"/>
    </g>
  </svg>`,
  swingbar: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
    <rect class="base" x="12" y="20" width="16" height="88" rx="2"/>
    <rect class="base" x="130" y="20" width="16" height="88" rx="2"/>
    <g transform="translate(28,90) rotate(-35)">
      <rect x="0" y="0" width="100" height="10" rx="2" fill="var(--white)"/>
      <rect x="0" y="0" width="16" height="10" fill="var(--amber)"/>
      <rect x="26" y="0" width="16" height="10" fill="var(--amber)"/>
      <rect x="52" y="0" width="16" height="10" fill="var(--amber)"/>
      <rect x="78" y="0" width="16" height="10" fill="var(--amber)"/>
    </g>
  </svg>`,
  sliding: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="98" width="140" height="6" fill="var(--steel-line)"/>
    <g fill="none" stroke="var(--white)" stroke-width="5">
      <line x1="30" y1="35" x2="30" y2="98"/>
      <line x1="55" y1="35" x2="55" y2="98"/>
      <line x1="80" y1="35" x2="80" y2="98"/>
      <line x1="105" y1="35" x2="105" y2="98"/>
      <line x1="130" y1="35" x2="130" y2="98"/>
      <line x1="20" y1="35" x2="140" y2="35"/>
      <line x1="20" y1="65" x2="140" y2="65"/>
    </g>
    <rect x="14" y="30" width="10" height="72" fill="var(--amber)"/>
  </svg>`,
  turnstile: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="80" cy="60" r="10" fill="var(--white)"/>
    <g stroke="var(--amber)" stroke-width="6" stroke-linecap="round">
      <line x1="80" y1="60" x2="80" y2="20"/>
      <line x1="80" y1="60" x2="115" y2="80"/>
      <line x1="80" y1="60" x2="45" y2="80"/>
    </g>
    <rect x="70" y="95" width="20" height="14" rx="2" fill="var(--steel-line)"/>
  </svg>`
};

/* ---- header / footer templates (injected on every page) ---- */
function renderHeader(active){
  const item = (href,label)=>`<li><a href="${href}" ${active===href?'aria-current="page"':''}>${label}</a></li>`;
  document.getElementById("site-header").innerHTML = `
    <div class="call-bar">
      <div class="wrap">
        <span class="tag">Sales by phone only — no online checkout</span>
        <a class="phone" href="tel:${SITE.phoneTel}">${ICON.phone.replace('viewBox="0 0 24 24"','viewBox="0 0 24 24" width="14" height="14" style="vertical-align:-2px;margin-right:6px"')}${SITE.phoneDisplay}</a>
      </div>
    </div>
    <header class="site">
      <div class="wrap">
        <a href="index.html" class="logo"><span class="mark">/</span>${SITE.companyName.toUpperCase()}</a>
        <nav class="main" id="main-nav">
          <ul>
            ${item("index.html","Home")}
            ${item("index.html#products","Products")}
            ${item("contact.html","Contact")}
            <li><a class="nav-cta" href="tel:${SITE.phoneTel}">Call Now</a></li>
          </ul>
        </nav>
        <button class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="main-nav">Menu</button>
      </div>
    </header>`;

  document.getElementById("menu-toggle")?.addEventListener("click", (e)=>{
    const nav = document.getElementById("main-nav");
    const open = nav.style.display === "block";
    nav.style.display = open ? "none" : "block";
    e.currentTarget.setAttribute("aria-expanded", String(!open));
  });
}

function renderFooter(){
  document.getElementById("site-footer").innerHTML = `
    <div class="stripe-rule"></div>
    <footer class="site">
      <div class="wrap">
        <span>© ${new Date().getFullYear()} ${SITE.companyFull}. All rights reserved.</span>
        <div class="foot-links">
          <a href="index.html">Home</a>
          <a href="contact.html">Contact</a>
          <a class="phone" href="tel:${SITE.phoneTel}">${SITE.phoneDisplay}</a>
        </div>
      </div>
    </footer>
    <a class="float-call" href="tel:${SITE.phoneTel}" aria-label="Call ${SITE.companyFull}">${ICON.phone}</a>`;
}

function bindPhones(){
  document.querySelectorAll("[data-phone-display]").forEach(el=> el.textContent = SITE.phoneDisplay);
  document.querySelectorAll("[data-phone-tel]").forEach(el=> el.setAttribute("href", `tel:${SITE.phoneTel}`));
}
