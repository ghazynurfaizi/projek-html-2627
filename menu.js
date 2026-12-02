/* ============================================================
   MENU PAGE LOGIC — Filter, Search & WhatsApp Order Estimator
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  window.renderSiteChrome("menu");

  const items = window.RED_PIZZA_DATA.menuItems;
  const outlets = window.RED_PIZZA_DATA.outlets;
  const grid = document.getElementById("menu-grid");
  const searchInput = document.getElementById("menu-search");
  const tabs = document.querySelectorAll(".filter-tab");

  let activeCategory = "all";
  let searchTerm = "";
  let cart = {}; // { id: qty }

  function renderMenu() {
    const filtered = items.filter((item) => {
      const matchCat = activeCategory === "all" || item.category === activeCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="col-span-full bg-white rounded-2xl border border-[#ead9c5] p-10 text-center">
          <p class="text-4xl mb-2">🍕</p>
          <p class="font-bold text-stone-800">Menu tidak ditemukan</p>
          <p class="text-xs text-stone-500 mt-1">Coba kata kunci lain atau pilih kategori "Semua Menu".</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const qty = cart[item.id] || 0;
        return `
          <article class="card-warm rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div class="flex items-start justify-between gap-2 mb-3">
                <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-[#fcf4ea] border border-[#edd8be]">
                  ${item.emoji}
                </div>
                <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
                  ${item.tag}
                </span>
              </div>
              <p class="text-[11px] font-semibold uppercase tracking-wider text-amber-800 mb-0.5">${item.crust}</p>
              <h3 class="font-display text-lg font-bold text-[#23140e]">${item.name}</h3>
              <p class="text-xs text-stone-600 mt-1.5 leading-relaxed">${item.desc}</p>
            </div>

            <div class="mt-5 pt-3.5 border-t border-[#f2e4d3] flex items-center justify-between gap-2">
              <span class="font-extrabold text-base text-[#c62828]">${window.formatIDR(item.price)}</span>
              <div class="flex items-center gap-2">
                ${
                  qty > 0
                    ? `<span class="text-xs font-extrabold px-2 py-1 rounded-lg bg-amber-100 text-amber-900">${qty}x</span>`
                    : ""
                }
                <button data-add-id="${item.id}" type="button" class="add-cart-btn px-3.5 py-2 rounded-xl bg-[#c62828] hover:bg-[#9c1a1a] text-white text-xs font-bold transition-colors">
                  + Tambah
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    document.querySelectorAll(".add-cart-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-add-id");
        cart[id] = (cart[id] || 0) + 1;
        const found = items.find((i) => i.id === id);
        window.showToast(`${found.name} ditambahkan ke estimasi`);
        renderMenu();
        renderCart();
      });
    });
  }

  function renderCart() {
    const listEl = document.getElementById("cart-items-list");
    const countBadge = document.getElementById("cart-count-badge");
    const totalEl = document.getElementById("cart-total-price");

    const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
    const totalItems = entries.reduce((acc, [, q]) => acc + q, 0);
    countBadge.textContent = `${totalItems} item`;

    if (!entries.length) {
      listEl.innerHTML = `<p class="text-sm text-stone-400 text-center py-6">Belum ada menu dipilih. Klik tombol <strong>+ Tambah</strong> pada menu di samping.</p>`;
      totalEl.textContent = "Rp 0";
      return;
    }

    let grandTotal = 0;
    listEl.innerHTML = entries
      .map(([id, qty]) => {
        const item = items.find((i) => i.id === id);
        const sub = item.price * qty;
        grandTotal += sub;
        return `
          <div class="flex items-center justify-between gap-2 bg-[#fcf8f2] border border-[#eddcc8] rounded-xl p-2.5">
            <div class="min-w-0">
              <p class="text-xs font-bold text-[#23140e] truncate">${item.name}</p>
              <p class="text-[11px] text-stone-500">${window.formatIDR(item.price)} × ${qty}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button data-dec="${id}" class="w-6 h-6 rounded-lg bg-white border border-[#dec7ae] text-xs font-bold hover:bg-red-50">-</button>
              <span class="text-xs font-extrabold w-4 text-center">${qty}</span>
              <button data-inc="${id}" class="w-6 h-6 rounded-lg bg-white border border-[#dec7ae] text-xs font-bold hover:bg-red-50">+</button>
            </div>
          </div>
        `;
      })
      .join("");

    totalEl.textContent = window.formatIDR(grandTotal);

    listEl.querySelectorAll("[data-dec]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-dec");
        cart[id] = Math.max(0, (cart[id] || 0) - 1);
        if (cart[id] === 0) delete cart[id];
        renderMenu();
        renderCart();
      });
    });

    listEl.querySelectorAll("[data-inc]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-inc");
        cart[id] = (cart[id] || 0) + 1;
        renderMenu();
        renderCart();
      });
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.getAttribute("data-cat");
      tabs.forEach((t) => {
        t.className =
          "filter-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-white border border-[#ead9c5] text-stone-700 hover:border-red-400";
      });
      tab.className = "filter-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-[#c62828] text-white shadow";
      renderMenu();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value;
      renderMenu();
    });
  }

  document.getElementById("cart-clear")?.addEventListener("click", () => {
    cart = {};
    renderMenu();
    renderCart();
    window.showToast("Daftar estimasi dikosongkan");
  });

  document.getElementById("cart-send-wa")?.addEventListener("click", () => {
    const entries = Object.entries(cart).filter(([, q]) => q > 0);
    if (!entries.length) {
      window.showToast("Pilih minimal 1 menu terlebih dahulu", "error");
      return;
    }
    const outletId = document.getElementById("cart-outlet-select").value;
    const outlet = outlets.find((o) => o.id === outletId) || outlets[0];

    let total = 0;
    const lines = entries.map(([id, qty]) => {
      const item = items.find((i) => i.id === id);
      const sub = item.price * qty;
      total += sub;
      return `- ${item.name} (${qty}x) = ${window.formatIDR(sub)}`;
    });

    const text = `Halo ${outlet.name}, saya ingin pesan:\n${lines.join("\n")}\n\nEstimasi Total: ${window.formatIDR(total)}\nMohon info ketersediaan & pengirimannya. Terima kasih!`;
    window.open(`https://wa.me/${outlet.waNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });

  renderMenu();
  renderCart();
  if (window.lucide) window.lucide.createIcons();
});
