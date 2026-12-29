'use strict';
/* APLORIX website: theme toggle, screenshot tabs, and download links from the latest GitHub release. */
(() => {
  const REPO = 'shiftnomous/aplorix-releases';
  const RELEASES = `https://github.com/${REPO}/releases`;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // ---------------------------------------------------------------- theme
  const root = document.documentElement;
  const systemLight = () => window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  const current = () => root.dataset.theme || (systemLight() ? 'light' : 'dark');
  const themeBtn = $('#themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = current() === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch { /* private mode */ }
    });
  }

  // ---------------------------------------------------------------- screenshot tabs (one set per .shots group)
  const SHOTS = {
    logs: { title: 'Live logs', alt: 'Live logs filtered to lines with findings: leaked passwords, tokens, card numbers and keys are underlined in red, and the line details panel shows a JSON Web Token', cap: 'Sensitive values are underlined as the lines arrive. Pick a line to see what was found and why.' },
    findings: { title: 'Findings', alt: 'Findings: each leaked value once, with its severity, OWASP Mobile Top 10 risk and where it was found', cap: 'Every value once, wherever it was found, with its OWASP risk. Triage it and export the report.' },
    dashboard: { title: 'Dashboard', alt: 'Dashboard: a high-risk banner, throughput, findings by severity, crashes and a live log activity chart', cap: 'The risk of the session at a glance, with throughput and log activity updated live while you test.' },
    'fz-case': { title: 'Case overview', alt: 'Forensic case overview for a jailbroken iPhone 13: acquisitions, hashed evidence files, red flags and the case details', cap: 'The case, the device and its state, evidence integrity and what to do next, always in view.' },
    'fz-flags': { title: 'Red flags', alt: 'Red flags: a device management profile, a global proxy profile, an enterprise-signed app and a large upload, each with the evidence file behind it', cap: 'What stands out, ranked by severity, with the evidence behind every flag. Import STIX 2 indicator sets to match known spyware.' },
    'fz-timeline': { title: 'Timeline', alt: 'Timeline of seven days: installs, permission grants, app use, unlocks, crashes and network use, with the incident window highlighted', cap: 'Installs, app use, permission use, unlocks, crashes and data use on one axis, with the incident window marked.' },
    'fz-apps': { title: 'Apps', alt: 'Apps sorted by risk: an enterprise-signed Sync Helper app with its signer, install time, background modes, data sent and red flags', cap: 'Every app with its install source, signer, times, access and data use, sorted by risk.' },
    'fz-comms': { title: 'Messages', alt: 'Messages: a parcel delivery phishing SMS, a new device alert, the bank one-time password and the transfer confirmation', cap: 'Messages, calls, contacts and browsing within the authorized scope, from the device, a rooted or jailbroken file system, or an encrypted backup.' },
    'fz-evidence': { title: 'Evidence', alt: 'Evidence: every collected file read-only, with its SHA-256 hash and the exact command that collected it', cap: 'Every collected file opens read-only, with its SHA-256 hash and the exact command that collected it.' },
    'fz-report': { title: 'Report', alt: 'Report: the examiner conclusion, bookmarked red flags with notes, report sections and export buttons', cap: 'Your conclusion and bookmarks become a PDF report with the hash manifest, or export the whole case as one hashed zip.' },
  };
  $$('.shots').forEach((group) => {
    const tabs = $$('[data-shot]', group);
    const img = $('[data-shot-img]', group);
    const title = $('[data-shot-title]', group);
    const cap = $('[data-shot-cap]', group);
    const show = (key) => {
      const s = SHOTS[key]; if (!s || !img) return;
      tabs.forEach((t) => { const on = t.dataset.shot === key; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
      img.style.opacity = '0';
      const next = new Image();
      next.onload = () => { img.src = next.src; img.alt = s.alt; img.style.opacity = '1'; };
      next.src = `img/${key}.jpg`;
      if (title) title.textContent = `APLORIX - ${s.title}`;
      if (cap) cap.textContent = s.cap;
    };
    tabs.forEach((t, i) => {
      t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1;
      t.addEventListener('click', () => show(t.dataset.shot));
      t.addEventListener('keydown', (e) => { // arrow keys move between tabs
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        n.focus(); show(n.dataset.shot);
      });
    });
  });

  // ---------------------------------------------------------------- year
  const y = $('#year'); if (y) y.textContent = String(new Date().getFullYear());

  // ---------------------------------------------------------------- downloads (home page only)
  if (!$('#download')) return;
  const ua = navigator.userAgent || '';
  const plat = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '').toLowerCase();
  const os = /win/.test(plat) || /Windows/.test(ua) ? 'windows'
    : /mac/.test(plat) || /Mac OS X/.test(ua) ? (/(iPhone|iPad)/.test(ua) ? 'mobile' : 'mac')
      : /android|iphone|ipad/i.test(ua) ? 'mobile'
        : /linux/.test(plat) || /Linux/.test(ua) ? 'linux' : '';
  const card = os && $(`.dl-card[data-os="${os}"]`);
  if (card) { card.classList.add('is-rec'); $('.rec', card).hidden = false; }
  if (os === 'mac') $('#macNote').hidden = false;

  const MATCH = {
    exe: (n) => /\.exe$/i.test(n),
    deb: (n) => /\.deb$/i.test(n),
    rpm: (n) => /\.rpm$/i.test(n),
    appimage: (n) => /\.appimage$/i.test(n),
  };
  const size = (b) => (b >= 1048576 ? `${Math.round(b / 1048576)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
  const status = $('#dlStatus');

  fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((rel) => {
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      let found = 0;
      for (const [key, test] of Object.entries(MATCH)) {
        const a = assets.find((x) => x && test(String(x.name || '')));
        if (!a) continue;
        found++;
        $$(`[data-asset="${key}"]`).forEach((el) => {
          el.href = a.browser_download_url;
          el.setAttribute('download', '');
          if (key !== 'exe') {
            const s = document.createElement('small');
            s.className = 'size'; s.textContent = size(a.size);
            el.appendChild(s);
          }
        });
        const f = $(`[data-file="${key}"]`);
        if (f) f.textContent = `${a.name} - ${size(a.size)}`;
      }
      const ver = String(rel.tag_name || rel.name || '').replace(/^v/i, '');
      const when = rel.published_at ? new Date(rel.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '';
      status.className = 'ok';
      status.textContent = '';
      const b = document.createElement('b'); b.textContent = `Version ${ver}`;
      status.append(b, when ? ` - released ${when}` : '', found ? '' : '. Choose a file on the release page.');
      const hv = $('#heroVer'); if (hv && ver) hv.textContent = `Latest version ${ver}`;
    })
    .catch(() => {
      // the GitHub API is unavailable or rate limited (60 requests an hour per address): the buttons keep
      // their fixed links, which always download the newest installer directly (releases/latest/download/...)
      status.textContent = 'The buttons below download the latest version.';
    });
})();
