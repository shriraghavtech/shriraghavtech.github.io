/* ============================================================
   SHRI RAGHAV TECH — SIDE SHORTCUT POP-UP BADGES
   Extracted from hardware-diagnostics.html and shared across
   every page of the website.
   ============================================================ */

(function () {
  'use strict';

  function injectSideShortcutBadges() {
    if (document.getElementById('srt-side-shortcut-badges')) return;

    const currentPage = decodeURIComponent(window.location.pathname.split('/').pop() || '');
    const diagPrefix = currentPage === 'hardware-diagnostics.html' ? '' : 'hardware-diagnostics.html';

    const aside = document.createElement('aside');
    aside.id = 'srt-side-shortcut-badges';
    aside.className = 'fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 p-2 font-mono pointer-events-none';

    aside.innerHTML = `
      <!-- Side Item 1: Studio Location -->
      <div class="group relative flex items-center justify-end pointer-events-auto">
        <button type="button" aria-label="Studio Location Details"
          class="w-11 h-11 rounded-l-2xl apple-white-glass text-red-600 dark:text-red-400 flex items-center justify-center shadow-2xl hover:bg-red-600 hover:text-white transition-all border-l border-y border-slate-300 dark:border-white/20">
          <span class="material-symbols-outlined text-xl">location_on</span>
        </button>
        <div style="right: 3.25rem;"
          class="absolute right-13 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 w-72 apple-white-glass rounded-2xl p-4 text-xs text-slate-800 dark:text-slate-200 shadow-2xl space-y-2.5 border border-slate-300 dark:border-white/20">
          <div class="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2">
            <span class="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
              <span class="material-symbols-outlined text-red-600">location_on</span> Palam Repair Studio
            </span>
            <span
              class="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-[9px] font-bold border border-emerald-300">OPEN
              7 DAYS</span>
          </div>
          <p class="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
            Shri Raghav Tech Repair Center, Main Market, Palam, New Delhi - 110045
          </p>
          <div class="space-y-1 text-[11px] pt-1 border-t border-slate-200 dark:border-white/10">
            <div class="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold">
              <span class="material-symbols-outlined text-xs">call</span>
              <a href="tel:+918512832150" class="hover:underline">+91 8512832150 Hotline</a>
            </div>
            <div class="flex items-center gap-2 text-slate-500 text-[10px]">
              <span class="material-symbols-outlined text-xs">schedule</span> Hours: 9:00 AM – 9:00 PM
            </div>
          </div>
        </div>
      </div>

      <!-- Side Item 2: Diagnostic Sections Menu -->
      <div class="group relative flex items-center justify-end pointer-events-auto">
        <button type="button" aria-label="Diagnostic Navigation"
          class="w-11 h-11 rounded-l-2xl apple-white-glass text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-2xl hover:bg-indigo-600 hover:text-white transition-all border-l border-y border-slate-300 dark:border-white/20">
          <span class="material-symbols-outlined text-xl">memory</span>
        </button>
        <div style="right: 3.25rem;"
          class="absolute right-13 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 w-64 apple-white-glass rounded-2xl p-4 text-xs text-slate-800 dark:text-slate-200 shadow-2xl space-y-2 border border-slate-300 dark:border-white/20">
          <div class="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-2">
            <span class="material-symbols-outlined text-indigo-600">precision_manufacturing</span>
            <strong class="text-slate-900 dark:text-white text-sm">Diagnostic Sections</strong>
          </div>
          <div class="grid grid-cols-1 gap-1 text-[11px] font-semibold">
            <a href="${diagPrefix}#card-motherboard"
              class="hover:text-indigo-600 flex items-center gap-2 py-1 border-b border-slate-100 dark:border-white/5"><span
                class="material-symbols-outlined text-xs text-indigo-500">developer_board</span> Motherboard</a>
            <a href="${diagPrefix}#card-processor"
              class="hover:text-red-600 flex items-center gap-2 py-1 border-b border-slate-100 dark:border-white/5"><span
                class="material-symbols-outlined text-xs text-red-500">memory</span> Processor</a>
            <a href="${diagPrefix}#card-graphics"
              class="hover:text-purple-600 flex items-center gap-2 py-1 border-b border-slate-100 dark:border-white/5"><span
                class="material-symbols-outlined text-xs text-purple-500">videogame_asset</span> Graphics</a>
            <a href="${diagPrefix}#card-cooling"
              class="hover:text-cyan-600 flex items-center gap-2 py-1 border-b border-slate-100 dark:border-white/5"><span
                class="material-symbols-outlined text-xs text-cyan-500">ac_unit</span> Cooling</a>
            <a href="${diagPrefix}#card-network"
              class="hover:text-sky-600 flex items-center gap-2 py-1 border-b border-slate-100 dark:border-white/5"><span
                class="material-symbols-outlined text-xs text-sky-500">wifi</span> Network</a>
            <a href="${diagPrefix}#card-warranty"
              class="hover:text-emerald-600 flex items-center gap-2 py-1"><span
                class="material-symbols-outlined text-xs text-emerald-500">verified_user</span> Warranty</a>
          </div>
        </div>
      </div>

      <!-- Side Item 3: Guarantee -->
      <div class="group relative flex items-center justify-end pointer-events-auto">
        <button type="button" aria-label="Warranty &amp; Guarantee Details"
          class="w-11 h-11 rounded-l-2xl apple-white-glass text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-2xl hover:bg-emerald-600 hover:text-white transition-all border-l border-y border-slate-300 dark:border-white/20">
          <span class="material-symbols-outlined text-xl">verified_user</span>
        </button>
        <div style="right: 3.25rem;"
          class="absolute right-13 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 w-64 apple-white-glass rounded-2xl p-4 text-xs text-slate-800 dark:text-slate-200 shadow-2xl space-y-2 border border-slate-300 dark:border-white/20">
          <div class="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-2">
            <span class="material-symbols-outlined text-emerald-600">verified_user</span>
            <strong class="text-slate-900 dark:text-white text-sm">Labor &amp; Component Guarantee</strong>
          </div>
          <p class="text-[11px] leading-relaxed font-semibold">
            90-Day Full Warranty on all labor and genuine replacement hardware components installed at Shri Raghav Tech.
          </p>
          <div
            class="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 pt-1 border-t border-slate-200 dark:border-white/10">
            <span class="material-symbols-outlined text-xs">workspace_premium</span> ISO 9001:2026 Certified Facility
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(aside);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectSideShortcutBadges);
  } else {
    injectSideShortcutBadges();
  }
})();
