/* ============================================================
   SHRI RAGHAV TECH — SIDE INFORMATION DRAWER WIDGET
   Injects a persistent, interactive side drawer widget accessible
   across all website pages with live status, shop metrics, diagnostics
   telemetry, location details, and the Owner's Website button.
   ============================================================ */

(function () {
  'use strict';

  function initSideDrawer() {
    if (document.getElementById('side-info-widget')) return;

    const widgetContainer = document.createElement('div');
    widgetContainer.id = 'side-info-widget';

    widgetContainer.innerHTML = `
      <!-- Launcher Dock Icons -->
      <div class="side-widget-dock">
        <button class="side-widget-btn" data-tab="status" aria-label="Shop Status & Metrics">
          <span class="material-symbols-outlined">troubleshoot</span>
          <span class="widget-tooltip">Live Shop Metrics</span>
        </button>

        <button class="side-widget-btn" data-tab="contact" aria-label="Contact & Location">
          <span class="material-symbols-outlined">contact_phone</span>
          <span class="widget-tooltip">Contact & Location</span>
        </button>

        <button class="side-widget-btn" data-tab="telemetry" aria-label="Diagnostics Telemetry">
          <span class="material-symbols-outlined">memory</span>
          <span class="widget-tooltip">Hardware Diagnostics</span>
        </button>

        <button class="side-widget-btn" data-tab="owner" aria-label="Founder & Owner Website">
          <span class="material-symbols-outlined">account_circle</span>
          <span class="widget-tooltip">Owner's Portfolio</span>
        </button>
      </div>

      <!-- Expandable Drawer Panel -->
      <div class="side-drawer-panel" id="side-drawer-panel">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200/80">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-blue-600" id="drawer-icon">troubleshoot</span>
            <h3 class="font-bold text-slate-900 text-sm" id="drawer-title">Live Shop Metrics</h3>
          </div>
          <button id="close-side-drawer" class="text-slate-400 hover:text-slate-700 transition-colors p-1 rounded-lg">
            <span class="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <!-- TAB 1: STATUS & METRICS -->
        <div class="drawer-tab-content flex flex-col gap-3" id="tab-status">
          <div class="flex items-center justify-between p-2.5 bg-emerald-50/80 border border-emerald-200/70 rounded-xl">
            <div class="flex items-center gap-2">
              <span class="status-dot-live"></span>
              <span class="text-xs font-bold text-emerald-800">SHOP OPEN NOW</span>
            </div>
            <span class="text-[11px] font-medium text-emerald-600">09:30 AM - 08:00 PM</span>
          </div>

          <div class="grid grid-cols-2 gap-2 text-left">
            <div class="p-2.5 bg-white/80 border border-slate-200/70 rounded-xl">
              <p class="text-[10px] text-slate-500 font-semibold uppercase">Turnaround</p>
              <p class="text-sm font-bold text-slate-800">24–48 Hours</p>
            </div>
            <div class="p-2.5 bg-white/80 border border-slate-200/70 rounded-xl">
              <p class="text-[10px] text-slate-500 font-semibold uppercase">BGA Success</p>
              <p class="text-sm font-bold text-blue-600">98.5% Rate</p>
            </div>
            <div class="p-2.5 bg-white/80 border border-slate-200/70 rounded-xl">
              <p class="text-[10px] text-slate-500 font-semibold uppercase">Repairs Done</p>
              <p class="text-sm font-bold text-slate-800">10,000+ Devices</p>
            </div>
            <div class="p-2.5 bg-white/80 border border-slate-200/70 rounded-xl">
              <p class="text-[10px] text-slate-500 font-semibold uppercase">Warranty</p>
              <p class="text-sm font-bold text-emerald-600">Up to 1 Year</p>
            </div>
          </div>

          <a href="diagnostics.html" class="glass-btn glass-btn-primary w-full text-center text-xs py-2">
            <span class="material-symbols-outlined text-sm">build</span> Run Online Diagnostics
          </a>
        </div>

        <!-- TAB 2: CONTACT & LOCATION -->
        <div class="drawer-tab-content flex-col gap-3 hidden" id="tab-contact">
          <div class="p-3 bg-white/80 border border-slate-200/70 rounded-xl space-y-2 text-xs">
            <div class="flex items-start gap-2">
              <span class="material-symbols-outlined text-slate-500 text-sm mt-0.5">location_on</span>
              <p class="text-slate-700 font-medium">Palam Extension, Sector 7 Dwarka, Palam, New Delhi 110045</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-slate-500 text-sm">call</span>
              <a href="tel:+918512832150" class="text-blue-600 font-bold hover:underline">+91 8512832150</a>
            </div>
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-slate-500 text-sm">mail</span>
              <a href="mailto:shriraghavtech@gmail.com" class="text-slate-700 font-medium hover:underline">shriraghavtech@gmail.com</a>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <a href="https://wa.me/918512832150" target="_blank" rel="noopener noreferrer" class="p-2 bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm hover:bg-emerald-600 transition-colors">
              <span class="material-symbols-outlined text-sm">chat</span> WhatsApp
            </a>
            <a href="contact.html" class="p-2 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm hover:bg-slate-800 transition-colors">
              <span class="material-symbols-outlined text-sm">map</span> Get Map
            </a>
          </div>
        </div>

        <!-- TAB 3: HARDWARE DIAGNOSTICS TELEMETRY -->
        <div class="drawer-tab-content flex-col gap-3 hidden" id="tab-telemetry">
          <div class="space-y-2 text-xs">
            <div class="p-2.5 bg-blue-50/80 border border-blue-200/60 rounded-xl">
              <div class="flex justify-between font-bold text-blue-900 mb-1">
                <span>BSOD Decoder</span>
                <span class="text-blue-600">Active</span>
              </div>
              <p class="text-[11px] text-blue-700">Decode Windows Stop Codes & dump files instantly.</p>
            </div>

            <div class="p-2.5 bg-slate-100/80 border border-slate-200/60 rounded-xl">
              <div class="flex justify-between font-bold text-slate-900 mb-1">
                <span>BIOS Beep Code Analyzer</span>
                <span class="text-slate-600">AMI / Award / Dell</span>
              </div>
              <p class="text-[11px] text-slate-600">Identify hardware fault sequence before repair.</p>
            </div>

            <div class="p-2.5 bg-emerald-50/80 border border-emerald-200/60 rounded-xl">
              <div class="flex justify-between font-bold text-emerald-900 mb-1">
                <span>Data Recovery Engine</span>
                <span class="text-emerald-700">99% Recovery</span>
              </div>
              <p class="text-[11px] text-emerald-700">Deep disk surface rebuild & partition recovery.</p>
            </div>
          </div>
        </div>

        <!-- TAB 4: OWNER INFO & OWNER WEBSITE BUTTON -->
        <div class="drawer-tab-content flex-col gap-3 hidden" id="tab-owner">
          <div class="p-3 bg-gradient-to-br from-blue-50/90 to-indigo-50/90 border border-blue-200/80 rounded-xl space-y-2 text-xs">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-md">
                NR
              </div>
              <div>
                <h4 class="font-bold text-slate-900 text-sm">Nikhil Raghav</h4>
                <p class="text-[11px] text-blue-700 font-medium">Founder & Lead Micro-Soldering Specialist</p>
              </div>
            </div>
            <p class="text-[11px] text-slate-600 leading-relaxed pt-1">
              9+ years of expertise in laptop motherboard repair, BGA micro-soldering, Cisco network defense, and systems engineering.
            </p>
          </div>

          <!-- PROMINENT OWNER WEBSITE BUTTON -->
          <a href="https://i-nikhilraghav.github.io/" target="_blank" rel="noopener noreferrer" class="glass-btn glass-btn-owner w-full text-center py-2.5 text-xs font-bold">
            <span class="material-symbols-outlined text-base">language</span>
            Visit Founder's Website
            <span class="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        </div>
      </div>
    `;

    document.body.appendChild(widgetContainer);

    // ── Side Drawer Interactivity ──
    const drawerPanel = document.getElementById('side-drawer-panel');
    const closeBtn = document.getElementById('close-side-drawer');
    const buttons = widgetContainer.querySelectorAll('.side-widget-btn');

    const tabConfigs = {
      status: { title: 'Live Shop Metrics', icon: 'troubleshoot' },
      contact: { title: 'Contact & Location', icon: 'contact_phone' },
      telemetry: { title: 'Hardware Diagnostics', icon: 'memory' },
      owner: { title: 'Founder & Owner Site', icon: 'account_circle' }
    };

    let activeTab = null;

    function openTab(tabName) {
      buttons.forEach(btn => {
        if (btn.dataset.tab === tabName) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      document.querySelectorAll('.drawer-tab-content').forEach(content => {
        content.classList.add('hidden');
        content.classList.remove('flex');
      });

      const activeContent = document.getElementById(`tab-${tabName}`);
      if (activeContent) {
        activeContent.classList.remove('hidden');
        activeContent.classList.add('flex');
      }

      const config = tabConfigs[tabName];
      if (config) {
        document.getElementById('drawer-title').textContent = config.title;
        document.getElementById('drawer-icon').textContent = config.icon;
      }

      drawerPanel.classList.add('open');
      activeTab = tabName;
    }

    function closeDrawer() {
      drawerPanel.classList.remove('open');
      buttons.forEach(btn => btn.classList.remove('active'));
      activeTab = null;
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const tab = this.dataset.tab;
        if (activeTab === tab && drawerPanel.classList.contains('open')) {
          closeDrawer();
        } else {
          openTab(tab);
        }
      });
    });

    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      closeDrawer();
    });

    document.addEventListener('click', function (e) {
      if (!widgetContainer.contains(e.target)) {
        closeDrawer();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSideDrawer);
  } else {
    initSideDrawer();
  }
})();

window.toggleHeaderMobileMenu = function() {
  const dropdown = document.getElementById('header-mobile-dropdown');
  const icon = document.getElementById('mobile-menu-icon');
  const btn = document.getElementById('mobile-menu-button');
  if (!dropdown) return;
  const isOpening = dropdown.classList.contains('hidden');
  dropdown.classList.toggle('hidden', !isOpening);
  if (icon) icon.textContent = isOpening ? 'close' : 'menu';
  if (btn) btn.setAttribute('aria-expanded', String(isOpening));
};

window.toggleHeaderSubmenu = function(event) {
  if (event) event.stopPropagation();
  const panel = document.getElementById('header-submenu-dropdown');
  const caret = document.getElementById('header-submenu-caret');
  const btn = document.getElementById('header-submenu-button');
  if (!panel) return;
  const isOpening = panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !isOpening);
  if (caret) caret.classList.toggle('rotated', isOpening);
  if (btn) btn.setAttribute('aria-expanded', String(isOpening));
};

window.toggleMobileSubpages = function() {
  const panel = document.getElementById('mobile-subpages-panel');
  const caret = document.getElementById('mobile-subpages-caret');
  const btn = document.getElementById('mobile-subpages-toggle');
  if (!panel) return;
  const isOpening = panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !isOpening);
  if (caret) caret.classList.toggle('rotated', isOpening);
  if (btn) btn.setAttribute('aria-expanded', String(isOpening));
};

(function initUnifiedHeader() {
  function closeSubmenu() {
    const panel = document.getElementById('header-submenu-dropdown');
    const caret = document.getElementById('header-submenu-caret');
    const btn = document.getElementById('header-submenu-button');
    if (panel) panel.classList.add('hidden');
    if (caret) caret.classList.remove('rotated');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function highlightActiveNav() {
    let page = decodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
    if (!page || page === '') page = 'index.html';
    if (page === 'Diagnostics Studio.html') page = 'diagnostics.html';
    if (page === 'readme.html') page = 'about.html';

    let subpageMatched = false;
    document.querySelectorAll('[data-nav-page]').forEach(link => {
      const target = link.getAttribute('data-nav-page');
      const isMatch = target === page;
      link.classList.toggle('active', isMatch);
      if (isMatch && link.classList.contains('srt-dropdown-item')) {
        subpageMatched = true;
      }
    });

    const submenuBtn = document.getElementById('header-submenu-button');
    if (submenuBtn) {
      submenuBtn.classList.toggle('active', subpageMatched);
    }

    if (subpageMatched) {
      const mobileSubPanel = document.getElementById('mobile-subpages-panel');
      const mobileSubCaret = document.getElementById('mobile-subpages-caret');
      const mobileSubBtn = document.getElementById('mobile-subpages-toggle');
      if (mobileSubPanel) mobileSubPanel.classList.remove('hidden');
      if (mobileSubCaret) mobileSubCaret.classList.add('rotated');
      if (mobileSubBtn) mobileSubBtn.setAttribute('aria-expanded', 'true');
    }
  }

  document.addEventListener('click', function(e) {
    const wrap = document.getElementById('header-submenu-wrap');
    if (wrap && !wrap.contains(e.target)) {
      closeSubmenu();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeSubmenu();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', highlightActiveNav);
  } else {
    highlightActiveNav();
  }
})();

/* ============================================================
   SHRI RAGHAV TECH — PWA SERVICE WORKER & INSTALL PROMPT
   ============================================================ */
(function initPWA() {
  'use strict';

  const isLocalhost = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
  const canRegisterSW = 'serviceWorker' in navigator && (window.location.protocol === 'https:' || isLocalhost);

  if (canRegisterSW) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () {
        // Silently ignore if service worker registration is unsupported in current context
      });
    });
  }

  // Standalone Install Prompt Banner
  let deferredInstallPrompt = null;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone) return;

  function removeInstallBanner() {
    const existing = document.getElementById('srt-pwa-install-banner');
    if (existing) existing.remove();
  }

  function showInstallBanner() {
    if (!deferredInstallPrompt || sessionStorage.getItem('srtPwaDismissed') === '1') return;
    if (document.getElementById('srt-pwa-install-banner')) return;

    const banner = document.createElement('div');
    banner.id = 'srt-pwa-install-banner';
    banner.style.cssText = 'position:fixed;bottom:4.75rem;left:1rem;z-index:55;display:flex;align-items:center;gap:0.65rem;padding:0.55rem 0.75rem;border-radius:1rem;background:rgba(255,255,255,0.88);backdrop-filter:blur(16px) saturate(180%);-webkit-backdrop-filter:blur(16px) saturate(180%);border:1px solid rgba(255,255,255,0.75);box-shadow:0 12px 32px rgba(15,23,42,0.16);font-family:"Hanken Grotesk",sans-serif;max-width:calc(100vw - 2rem);';

    if (document.documentElement.classList.contains('dark')) {
      banner.style.background = 'rgba(15,23,42,0.9)';
      banner.style.borderColor = 'rgba(255,255,255,0.18)';
      banner.style.color = '#f8fafc';
    }

    banner.innerHTML = `
      <img src="assets/favicons/new logo.png" onerror="this.onerror=null;this.src='assets/images/Shri 1.png';" alt="Shri Raghav Tech App" style="width:2rem;height:2rem;border-radius:9999px;object-fit:contain;flex-shrink:0;"/>
      <div style="line-height:1.25;min-width:0;">
        <div style="font-size:0.78rem;font-weight:800;">Shri Raghav Tech App</div>
        <div style="font-size:0.68rem;opacity:0.75;font-family:'JetBrains Mono',monospace;">Install for fast offline access</div>
      </div>
      <button type="button" id="srt-pwa-install-btn" style="padding:0.4rem 0.75rem;border-radius:0.65rem;background:#dc2626;color:#ffffff;font-size:0.72rem;font-weight:800;border:none;cursor:pointer;white-space:nowrap;">Install</button>
      <button type="button" id="srt-pwa-dismiss-btn" aria-label="Dismiss Install Prompt" style="padding:0.25rem;background:transparent;border:none;color:inherit;opacity:0.65;cursor:pointer;display:flex;align-items:center;justify-content:center;">
        <span class="material-symbols-outlined" style="font-size:1rem;">close</span>
      </button>
    `;

    document.body.appendChild(banner);

    const installBtn = document.getElementById('srt-pwa-install-btn');
    const dismissBtn = document.getElementById('srt-pwa-dismiss-btn');

    if (installBtn) {
      installBtn.addEventListener('click', async function () {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try {
          await deferredInstallPrompt.userChoice;
        } catch (err) {}
        deferredInstallPrompt = null;
        removeInstallBanner();
      });
    }

    if (dismissBtn) {
      dismissBtn.addEventListener('click', function () {
        sessionStorage.setItem('srtPwaDismissed', '1');
        removeInstallBanner();
      });
    }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showInstallBanner);
    } else {
      showInstallBanner();
    }
  });

  window.addEventListener('appinstalled', function () {
    deferredInstallPrompt = null;
    removeInstallBanner();
  });
})();
