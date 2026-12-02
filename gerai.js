/* ============================================================
   GERAI / OUTLETS PAGE LOGIC — Interactive Map & Address Cards
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  window.renderSiteChrome("gerai");

  const outlets = window.RED_PIZZA_DATA.outlets;
  let selectedId = outlets[0].id;
  let activeFilter = "all";

  // Respect URL hash (e.g. gerai.html#sumber)
  if (window.location.hash) {
    const hashId = window.location.hash.replace("#", "");
    if (outlets.some((o) => o.id === hashId)) {
      selectedId = hashId;
    }
  }

  function renderMapPins() {
    const layer = document.getElementById("map-pins-layer");
    if (!layer) return;

    layer.innerHTML = outlets
      .map((o) => {
        const isSelected = o.id === selectedId;
        const pinBg = o.isTungku ? "bg-[#c62828]" : "bg-[#d98a2b]";
        return `
          <button
            type="button"
            data-pin-id="${o.id}"
            style="left: ${o.coords.x}%; top: ${o.coords.y}%;"
            class="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-10"
          >
            <div class="flex flex-col items-center">
              <div class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold whitespace-nowrap shadow-md mb-1 transition-all ${
                isSelected
                  ? "bg-[#23140e] text-amber-200 scale-105"
                  : "bg-white/95 text-[#23140e] border border-[#dec7ae] group-hover:bg-[#23140e] group-hover:text-white"
              }">
                ${o.name.replace("Red Pizza ", "")}
              </div>
              <div class="w-6 h-6 rounded-full ${pinBg} border-2 border-white shadow-lg flex items-center justify-center ${
                isSelected ? "ring-4 ring-red-500/35 scale-125" : "group-hover:scale-110"
              } transition-transform">
                <span class="w-2 h-2 rounded-full bg-white"></span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    layer.querySelectorAll("[data-pin-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedId = btn.getAttribute("data-pin-id");
        renderMapPins();
        renderSelectedPanel();
      });
    });
  }

  function renderSelectedPanel() {
    const panel = document.getElementById("selected-outlet-panel");
    if (!panel) return;
    const o = outlets.find((item) => item.id === selectedId) || outlets[0];

    panel.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-xs font-extrabold ${
            o.isTungku ? "bg-red-100 text-red-800 border border-red-200" : "bg-amber-100 text-amber-900 border border-amber-200"
          }">
            ${o.badge}
          </span>
          <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            ● Buka Hari Ini
          </span>
        </div>

        <h3 class="font-display text-2xl font-black text-[#23140e]">${o.name}</h3>
        <p class="text-xs font-bold text-amber-800 mt-0.5">${o.concept}</p>

        <div class="mt-4 p-4 rounded-2xl bg-[#fcf8f2] border border-[#ead9c5] space-y-2.5">
          <div>
            <p class="text-[11px] uppercase tracking-wider font-bold text-stone-500">Alamat Lengkap</p>
            <p class="text-sm font-semibold text-[#23140e] leading-relaxed mt-0.5">${o.address}</p>
          </div>
          <div>
            <p class="text-[11px] uppercase tracking-wider font-bold text-stone-500">Patokan Lokasi</p>
            <p class="text-xs text-stone-700 mt-0.5">${o.landmark}</p>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1 text-xs">
            <div>
              <p class="text-[11px] font-bold text-stone-500">Jam Buka</p>
              <p class="font-semibold text-stone-800">${o.hours.replace("Senin – Minggu: ", "")}</p>
            </div>
            <div>
              <p class="text-[11px] font-bold text-stone-500">Kontak / WA</p>
              <p class="font-semibold text-stone-800">${o.phone}</p>
            </div>
          </div>
        </div>

        <ul class="mt-4 space-y-1.5 text-xs text-stone-700">
          ${o.highlights.map((h) => `<li class="flex items-start gap-2"><span class="text-red-700 font-bold">✓</span><span>${h}</span></li>`).join("")}
        </ul>
      </div>

      <div class="mt-6 pt-4 border-t border-[#f0e2d1] grid grid-cols-2 gap-2.5">
        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}" target="_blank" rel="noopener noreferrer" class="btn-primary py-2.5 px-3 text-xs flex items-center justify-center gap-1.5">
          <i data-lucide="navigation" class="w-4 h-4"></i>
          <span>Buka Google Maps</span>
        </a>
        <button type="button" data-copy-addr="${o.address}" class="copy-addr-btn btn-secondary py-2.5 px-3 text-xs flex items-center justify-center gap-1.5">
          <i data-lucide="copy" class="w-4 h-4"></i>
          <span>Salin Alamat</span>
        </button>
      </div>
    `;

    bindCopyButtons();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderCards() {
    const grid = document.getElementById("outlets-cards-grid");
    if (!grid) return;

    const filtered = outlets.filter((o) => {
      if (activeFilter === "tungku") return o.isTungku;
      if (activeFilter === "kota") return o.area === "kota";
      if (activeFilter === "kabupaten") return o.area === "kabupaten";
      return true;
    });

    grid.innerHTML = filtered
      .map(
        (o) => `
      <article id="${o.id}" class="card-warm rounded-3xl p-6 flex flex-col justify-between">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="px-3 py-1 rounded-full text-xs font-bold ${
              o.isTungku ? "bg-red-100 text-red-800 border border-red-200" : "bg-amber-100 text-amber-900 border border-amber-200"
            }">
              ${o.badge}
            </span>
            <span class="text-xs font-semibold text-stone-500">🕒 ${o.hours}</span>
          </div>

          <h3 class="font-display text-2xl font-black text-[#23140e]">${o.name}</h3>
          <p class="text-xs font-bold text-amber-800 mb-3">${o.concept}</p>

          <div class="bg-[#fcf8f2] border border-[#ead9c5] rounded-2xl p-4 mb-4">
            <p class="text-[11px] uppercase tracking-wider font-bold text-stone-500 mb-1">Alamat Gerai</p>
            <p class="text-sm font-semibold text-[#23140e] leading-relaxed">${o.address}</p>
            <p class="text-xs text-stone-500 mt-1.5">Patokan: ${o.landmark}</p>
          </div>

          <div class="flex flex-wrap gap-1.5 mb-4">
            ${o.services.map((s) => `<span class="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 text-[11px] font-semibold">${s}</span>`).join("")}
          </div>
        </div>

        <div class="pt-4 border-t border-[#f0e2d1] flex flex-wrap items-center gap-2.5">
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}" target="_blank" rel="noopener noreferrer" class="btn-primary px-4 py-2.5 text-xs inline-flex items-center gap-1.5">
            <i data-lucide="map-pin" class="w-4 h-4"></i>
            <span>Petunjuk Arah</span>
          </a>
          <a href="https://wa.me/${o.waNumber}?text=${encodeURIComponent("Halo " + o.name + ", saya ingin bertanya menu / reservasi.")}" target="_blank" rel="noopener noreferrer" class="btn-secondary px-4 py-2.5 text-xs inline-flex items-center gap-1.5">
            <i data-lucide="message-circle" class="w-4 h-4 text-emerald-700"></i>
            <span>WhatsApp Gerai</span>
          </a>
          <button type="button" data-copy-addr="${o.address}" class="copy-addr-btn px-3 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 transition-colors">
            Salin Alamat
          </button>
        </div>
      </article>
    `
      )
      .join("");

    bindCopyButtons();
    if (window.lucide) window.lucide.createIcons();
  }

  function bindCopyButtons() {
    document.querySelectorAll(".copy-addr-btn").forEach((btn) => {
      btn.onclick = async () => {
        const addr = btn.getAttribute("data-copy-addr");
        try {
          await navigator.clipboard.writeText(addr);
          window.showToast("Alamat gerai berhasil disalin!");
        } catch {
          window.showToast("Alamat siap disalin: " + addr);
        }
      };
    });
  }

  document.querySelectorAll(".outlet-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter");
      document.querySelectorAll(".outlet-filter").forEach((b) => {
        b.className = "outlet-filter px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-white border border-[#ead9c5] text-stone-700 hover:border-red-400";
      });
      btn.className = "outlet-filter px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-[#c62828] text-white shadow";
      renderCards();
    });
  });

  renderMapPins();
  renderSelectedPanel();
  renderCards();
});
