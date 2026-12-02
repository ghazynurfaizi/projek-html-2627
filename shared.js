/* ============================================================
   RED PIZZA TUNGKU CIREBON — Shared Data, Nav & Utilities
   ============================================================ */

window.RED_PIZZA_DATA = {
  brand: {
    name: "Red Pizza Tungku Cirebon",
    shortName: "RED PIZZA TUNGKU",
    tagline: "Adonan Tipis Gaya Italia • Panggang Tungku Kayu Asli",
    instagram: "@redpizza.id",
    instagramUrl: "https://www.instagram.com/redpizza.id/",
    officialStore: "https://redpizza.store/",
    whatsappPrimary: "628112400053",
    whatsappSecondary: "628112400068",
    whatsappDisplay1: "+62 811-240-0053",
    whatsappDisplay2: "+62 811-240-0068",
    hoursDefault: "Setiap Hari, 09.00 – 22.00 WIB"
  },

  outlets: [
    {
      id: "cipto",
      name: "Red Pizza Tungku Cipto",
      badge: "Flagship Tungku • Kota Cirebon",
      concept: "Italian Pizza Tungku",
      area: "kota",
      isTungku: true,
      address: "Jl. DR. Cipto Mangunkusumo No. 157C, Kel. Pekiringan, Kec. Kesambi, Kota Cirebon, Jawa Barat 45134",
      landmark: "Koridor utama Jl. Dr. Cipto Mangunkusumo, area Kesambi",
      hours: "Senin – Minggu: 09.00 – 22.00 WIB",
      phone: "+62 811-240-0068",
      waNumber: "628112400068",
      services: ["Dine-In Tungku", "Takeaway", "Red Antar", "GoFood", "GrabFood", "ShopeeFood"],
      highlights: [
        "Tungku panggang bata langsung di area dapur terbuka",
        "Spesialis adonan tipis rendah gluten gaya Italia",
        "Area dine-in nyaman untuk keluarga & nongkrong"
      ],
      mapQuery: "Red Pizza Tungku Jl. DR. Cipto Mangunkusumo No. 157C Cirebon",
      coords: { x: 46, y: 42 }
    },
    {
      id: "sumber",
      name: "Red Pizza Tungku Sumber",
      badge: "Konsep Tungku • Kab. Cirebon",
      concept: "Italian Pizza Tungku",
      area: "kabupaten",
      isTungku: true,
      address: "Jl. Pangeran Cakra Buana No. 999 (Area No. 98–999), Kemantren, Kec. Sumber, Kabupaten Cirebon, Jawa Barat 45611",
      landmark: "Dekat area Bubur Ayam Berkah Food Stall, jalur utama Sumber",
      hours: "Senin – Minggu: 09.00 – 22.00 WIB",
      phone: "+62 811-240-0068",
      waNumber: "628112400068",
      services: ["Dine-In Tungku", "Takeaway", "Red Antar", "GoFood", "GrabFood", "ShopeeFood"],
      highlights: [
        "Gerai Pizza Tungku andalan untuk wilayah Cirebon Selatan & Sumber",
        "Panggang tungku panas tinggi dengan pinggiran renyah (crispy)",
        "Parkir luas dan akses mudah dari pusat pemerintahan Kab. Cirebon"
      ],
      mapQuery: "Red Pizza Tungku Jl. Pangeran Cakra Buana No. 999 Kemantren Sumber Cirebon",
      coords: { x: 24, y: 74 }
    },
    {
      id: "perumnas",
      name: "Red Pizza Perumnas (Ciremai Raya)",
      badge: "Cabang Perumnas • Kota Cirebon",
      concept: "American Pizza, Chicken & Burger",
      area: "kota",
      isTungku: false,
      address: "Jl. Ciremai Raya No. F10 Perumnas (Depan Apotek K24), Kel. Larangan, Kec. Harjamukti, Kota Cirebon, Jawa Barat 45142",
      landmark: "Tepat di depan Apotek K24 Perumnas, Harjamukti",
      hours: "Senin – Minggu: 09.00 – 22.00 WIB",
      phone: "+62 811-240-0053",
      waNumber: "628112400053",
      services: ["Dine-In", "Takeaway", "Red Antar", "GoFood", "GrabFood", "ShopeeFood"],
      highlights: [
        "Pilihan favorit keluarga dengan adonan American Pizza tebal & empuk",
        "Tersedia lengkap Red Fire Chicken, Burger, Pasta & Kopi",
        "Lokasi strategis di kawasan padat penduduk Perumnas"
      ],
      mapQuery: "Red Pizza Jl. Ciremai Raya F10 Perumnas Harjamukti Cirebon",
      coords: { x: 74, y: 66 }
    },
    {
      id: "csb",
      name: "Red Pizza Area CSB Mall",
      badge: "Pusat Kota • Area CSB",
      concept: "Pizza, Pasta & Quick Bites",
      area: "kota",
      isTungku: true,
      address: "Kompleks Ruko Chelsea Blue No. 9–10, Jl. DR. Cipto Mangunkusumo No. 26 (Area CSB Mall), Pekiringan, Kec. Kesambi, Kota Cirebon, Jawa Barat 45131",
      landmark: "Kawasan Ruko Chelsea Blue, kompleks Cirebon Super Block (CSB)",
      hours: "Senin – Minggu: 10.00 – 22.00 WIB",
      phone: "+62 811-240-0053",
      waNumber: "628112400053",
      services: ["Dine-In", "Takeaway", "GoFood", "GrabFood", "ShopeeFood"],
      highlights: [
        "Dekat pusat perbelanjaan & perkantoran CSB Mall Cirebon",
        "Cocok untuk makan siang cepat, meeting santai, atau bawa pulang",
        "Menu lengkap pizza, lasagna, zuppa soup & kopi susu gula aren"
      ],
      mapQuery: "Kompleks Chelsea Blue Ruko 9-10 Jl. DR. Cipto Mangunkusumo 26 Cirebon",
      coords: { x: 56, y: 27 }
    }
  ],

  menuItems: [
    // PIZZA TUNGKU ITALIA
    {
      id: "traffic-light",
      name: "Traffic Light Pizza",
      category: "pizza",
      tag: "Best Seller Tungku",
      price: 79000,
      crust: "Italian Thin Crust (Tungku)",
      desc: "Saus tomat khas Italia, smoked beef, daging sapi giling, aneka sayuran segar, mayones Jepang, black olive, keju mozzarella & parmesan.",
      accent: "#c62828",
      emoji: "🍕"
    },
    {
      id: "meat-lover",
      name: "Meat Lover Pizza",
      category: "pizza",
      tag: "Favorit Keluarga",
      price: 73000,
      crust: "Italian Thin Crust (Tungku)",
      desc: "Perpaduan melimpah daging sapi cincang, sosis pilihan, jamur champignon, saus tomat Italia, serta lelehan keju mozzarella dan parmesan.",
      accent: "#b71c1c",
      emoji: "🥩"
    },
    {
      id: "truffle-pizza",
      name: "Truffle Pizza",
      category: "pizza",
      tag: "Signature Chef",
      price: 82000,
      crust: "Italian Thin Crust (Tungku)",
      desc: "Aroma truffle oil premium berpadu telur lembut, jamur champignon, saus tomat Italia, dan lelehan keju mozzarella panggang tungku.",
      accent: "#6d4c41",
      emoji: "🍄"
    },
    {
      id: "margherita",
      name: "Margherita Classic",
      category: "pizza",
      tag: "Otentik Italia",
      price: 65000,
      crust: "Italian Thin Crust (Tungku)",
      desc: "Kesederhanaan otentik Napoli: saus tomat segar, keju mozzarella & parmesan, daun basil aromatik, dan tetesan extra virgin olive oil.",
      accent: "#2e7d32",
      emoji: "🌿"
    },
    {
      id: "carbonara-pizza",
      name: "Carbonara Pizza",
      category: "pizza",
      tag: "Creamy Tungku",
      price: 62500,
      crust: "Italian Thin Crust (Tungku)",
      desc: "Saus krim carbonara gurih dipadukan smoked beef, telur panggang, keju mozzarella melimpah, dan rempah khas Italia.",
      accent: "#d98a2b",
      emoji: "🧀"
    },
    {
      id: "quattro-formaggi",
      name: "Quattro Formaggi Pizza",
      category: "pizza",
      tag: "4 Keju Pilihan",
      price: 76000,
      crust: "Italian Thin Crust (Tungku)",
      desc: "Surga pecinta keju dengan kombinasi 4 keju Italia (mozzarella, parmesan, cheddar, dan cream cheese) panggang tungku berpinggir renyah.",
      accent: "#f59e0b",
      emoji: "🧈"
    },
    {
      id: "pepperoni-tungku",
      name: "Pepperoni Crunch",
      category: "pizza",
      tag: "Klasik Renyah",
      price: 69000,
      crust: "Italian Thin Crust (Tungku)",
      desc: "Irisan beef pepperoni renyah di tepiannya di atas saus tomat Italia dan mozzarella panggang panas tinggi.",
      accent: "#d32f2f",
      emoji: "🔥"
    },
    // PASTA & SIDE DISH
    {
      id: "beef-lasagna",
      name: "Beef Lasagna Panggang",
      category: "pasta",
      tag: "Favorit Dine-In",
      price: 21000,
      crust: "Pasta Panggang",
      desc: "Lapisan pasta lembut dengan saus bolognese daging sapi cincang, saus bechamel gurih, dan keju panggang.",
      accent: "#c62828",
      emoji: "🍝"
    },
    {
      id: "zuppa-soup",
      name: "Zuppa Soup Hangat",
      category: "pasta",
      tag: "Creamy Pastry",
      price: 21000,
      crust: "Puff Pastry",
      desc: "Sup krim jagung dan ayam hangat ditutup puff pastry renyah keemasan yang baru keluar dari panggangan.",
      accent: "#d98a2b",
      emoji: "🥐"
    },
    {
      id: "cheesy-stick",
      name: "Cheesy Stick Mozzarella",
      category: "pasta",
      tag: "Camilan",
      price: 17000,
      crust: "Side Dish",
      desc: "Stik adonan pizza tipis berbalut keju mozzarella panggang dan taburan oregano.",
      accent: "#eab308",
      emoji: "🥖"
    },
    // AYAM, BURGER & RICE BOWL
    {
      id: "red-fire-chicken",
      name: "Paket Crispy Ori / Red Fire",
      category: "chicken",
      tag: "Hemat & Kenyang",
      price: 25000,
      crust: "Ayam + Nasi + Es Teh",
      desc: "Ayam goreng tepung super renyah ukuran besar dengan pilihan saus pedas Red Fire atau sambal geprek, lengkap dengan nasi dan es teh.",
      accent: "#e65100",
      emoji: "🍗"
    },
    {
      id: "premium-burger",
      name: "Premium Beef / Chicken Burger",
      category: "chicken",
      tag: "Juicy Patty",
      price: 28000,
      crust: "Burger & Fries Ready",
      desc: "Roti bun lembut berisi daging sapi/ayam krispi pilihan, keju slice, selada segar, dan saus spesial Red Pizza.",
      accent: "#b45309",
      emoji: "🍔"
    },
    {
      id: "rice-bowl",
      name: "Chicken Blackpepper Rice Bowl",
      category: "chicken",
      tag: "Praktis",
      price: 20000,
      crust: "Rice Bowl",
      desc: "Potongan ayam renyah disiram saus lada hitam hangat di atas nasi pulen, pas untuk makan siang praktis.",
      accent: "#57534e",
      emoji: "🍚"
    },
    // MINUMAN & KOPI
    {
      id: "kopi-gula-aren",
      name: "Kopi Susu Gula Aren",
      category: "drink",
      tag: "Signature Coffee",
      price: 25000,
      crust: "Es / Panas",
      desc: "Espresso arabika pilihan berpadu susu segar creamy dan manis gurih gula aren nusantara.",
      accent: "#6d4c41",
      emoji: "☕"
    },
    {
      id: "flavoured-latte",
      name: "Hazelnut / Caramel Latte",
      category: "drink",
      tag: "Cafe Series",
      price: 26000,
      crust: "Es / Panas",
      desc: "Caffe latte lembut dengan sirup hazelnut atau caramel yang harum menemani santap pizza.",
      accent: "#92400e",
      emoji: "🧋"
    },
    {
      id: "macchiato-series",
      name: "Matcha / Choco Macchiato",
      category: "drink",
      tag: "Non-Coffee",
      price: 23000,
      crust: "Cold Brewed",
      desc: "Minuman cokelat atau greentea matcha premium dengan lapisan krim keju lembut di atasnya.",
      accent: "#15803d",
      emoji: "🍵"
    }
  ]
};

window.formatIDR = function (num) {
  return "Rp " + Number(num).toLocaleString("id-ID");
};

window.showToast = function (message, tone = "success") {
  let toast = document.getElementById("global-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "global-toast";
    toast.className = "toast-banner";
    document.body.appendChild(toast);
  }
  const bg =
    tone === "error"
      ? "bg-red-900 text-white border-red-700"
      : "bg-stone-900 text-amber-50 border-amber-700/50";
  toast.innerHTML = `
    <div class="flex items-center gap-3 px-4 py-3 rounded-xl border shadow-2xl ${bg}">
      <span class="text-lg">${tone === "error" ? "⚠️" : "🔥"}</span>
      <span class="text-sm font-semibold">${message}</span>
    </div>
  `;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
};

window.renderSiteChrome = function (activePage) {
  const navItems = [
    { id: "home", label: "Beranda", href: "index.html", icon: "flame" },
    { id: "menu", label: "Menu Tungku", href: "menu.html", icon: "utensils" },
    { id: "gerai", label: "Lokasi & Gerai", href: "gerai.html", icon: "map-pin" },
    { id: "minigame", label: "Mini Game Chef", href: "minigame.html", icon: "gamepad-2", highlight: true },
    { id: "tentang", label: "Tentang & Pesan", href: "tentang.html", icon: "phone-call" }
  ];

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="bg-[#2a120b] text-amber-100 text-xs py-2 px-4 border-b border-amber-900/50">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 text-center sm:text-left">
          <div class="flex items-center gap-2 flex-wrap justify-center">
            <span class="px-2 py-0.5 rounded-full bg-red-600 text-white font-bold text-[10px] tracking-wide uppercase">
              🔥 Tungku Kayu Cirebon
            </span>
            <span class="text-amber-100/90">Cipto 157C • Sumber 999 • Perumnas F10 • CSB Ruko Chelsea Blue</span>
          </div>
          <div class="flex items-center gap-3 text-[11px] text-amber-200/90">
            <span>🕒 Buka 09.00 – 22.00 WIB</span>
            <span class="hidden md:inline">•</span>
            <a href="gerai.html" class="hidden md:inline underline hover:text-white">Lihat Semua Alamat</a>
          </div>
        </div>
      </div>
      <header class="sticky top-0 z-40 nav-glass">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-18 py-3">
            <a href="index.html" class="flex items-center gap-3 group">
              <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#c62828] to-[#8e1818] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <i data-lucide="flame" class="w-6 h-6 text-amber-200"></i>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="font-display text-xl font-black tracking-tight text-[#23140e]">RED PIZZA TUNGKU</span>
                  <span class="hidden sm:inline-block text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-200">
                    Cirebon
                  </span>
                </div>
                <p class="text-[11px] text-stone-500 font-medium leading-tight">Italian Thin-Crust • Wood-Fired Heritage</p>
              </div>
            </a>

            <nav class="hidden lg:flex items-center gap-1.5">
              ${navItems
                .map((item) => {
                  const isActive = item.id === activePage;
                  const extraBadge =
                    item.highlight && !isActive
                      ? `<span class="ml-1 px-1.5 py-0.5 text-[10px] rounded-full bg-amber-100 text-amber-900 font-bold">Mainkan!</span>`
                      : "";
                  return `
                    <a href="${item.href}" class="nav-link inline-flex items-center gap-1.5 ${isActive ? "active" : ""}">
                      <i data-lucide="${item.icon}" class="w-4 h-4"></i>
                      <span>${item.label}</span>
                      ${extraBadge}
                    </a>
                  `;
                })
                .join("")}
            </nav>

            <div class="flex items-center gap-2">
              <a href="minigame.html" class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/15 text-amber-900 hover:bg-amber-500/25 border border-amber-400/40 text-xs font-bold transition-colors">
                <i data-lucide="chef-hat" class="w-4 h-4 text-red-700"></i>
                <span>Game Buat Pizza</span>
              </a>
              <button id="mobile-menu-toggle" type="button" aria-label="Buka menu navigasi" class="lg:hidden p-2.5 rounded-xl border border-[#e3cdb4] bg-white text-stone-800 hover:bg-amber-50">
                <i data-lucide="menu" class="w-5 h-5"></i>
              </button>
            </div>
          </div>

          <div id="mobile-nav-drawer" class="hidden lg:hidden pb-4 pt-2 border-t border-[#ead9c5]">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${navItems
                .map((item) => {
                  const isActive = item.id === activePage;
                  return `
                    <a href="${item.href}" class="flex items-center justify-between px-4 py-2.5 rounded-xl font-semibold text-sm ${
                      isActive
                        ? "bg-red-700 text-white shadow"
                        : "bg-white text-stone-800 border border-[#ead9c5] hover:border-red-300"
                    }">
                      <span class="flex items-center gap-2">
                        <i data-lucide="${item.icon}" class="w-4 h-4"></i>
                        ${item.label}
                      </span>
                      ${item.highlight ? '<span class="text-[11px] px-2 py-0.5 rounded-full bg-amber-200 text-amber-950 font-bold">Seru</span>' : ""}
                    </a>
                  `;
                })
                .join("")}
            </div>
          </div>
        </div>
      </header>
    `;

    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-nav-drawer");
    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", () => {
        drawer.classList.toggle("hidden");
      });
    }
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <footer class="bg-[#21100a] text-amber-100/85 border-t border-amber-900/60 mt-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div class="flex items-center gap-2.5 mb-3">
                <div class="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center">
                  <i data-lucide="flame" class="w-5 h-5 text-amber-200"></i>
                </div>
                <span class="font-display text-lg font-black text-white">RED PIZZA TUNGKU</span>
              </div>
              <p class="text-sm text-amber-100/70 leading-relaxed">
                Pelopor Italian Pizza panggang tungku di Cirebon dengan adonan tipis rendah gluten yang renyah di pinggir, lezat di setiap potongan.
              </p>
              <div class="mt-4 flex flex-wrap gap-2 text-xs">
                <span class="px-2.5 py-1 rounded-lg bg-white/10 text-amber-200">🍕 GoFood</span>
                <span class="px-2.5 py-1 rounded-lg bg-white/10 text-amber-200">🛵 GrabFood</span>
                <span class="px-2.5 py-1 rounded-lg bg-white/10 text-amber-200">🛍️ ShopeeFood</span>
                <span class="px-2.5 py-1 rounded-lg bg-white/10 text-amber-200">🚀 Red Antar</span>
              </div>
            </div>

            <div>
              <h4 class="font-bold text-white mb-3 text-sm uppercase tracking-wider">Navigasi 5 Halaman</h4>
              <ul class="space-y-2 text-sm">
                <li><a href="index.html" class="hover:text-amber-300 transition-colors">1. Beranda Utama</a></li>
                <li><a href="menu.html" class="hover:text-amber-300 transition-colors">2. Menu & Daftar Harga</a></li>
                <li><a href="gerai.html" class="hover:text-amber-300 transition-colors">3. Lokasi & Alamat Gerai</a></li>
                <li><a href="minigame.html" class="hover:text-amber-300 transition-colors text-amber-300 font-semibold">4. Mini Game Chef Tungku</a></li>
                <li><a href="tentang.html" class="hover:text-amber-300 transition-colors">5. Tentang & Pesan Antar</a></li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-white mb-3 text-sm uppercase tracking-wider">Gerai Pizza Tungku</h4>
              <ul class="space-y-2.5 text-xs text-amber-100/80">
                <li>
                  <strong class="text-white block">Tungku Cipto (Kota Cirebon)</strong>
                  Jl. DR. Cipto Mangunkusumo No. 157C, Kesambi
                </li>
                <li>
                  <strong class="text-white block">Tungku Sumber (Kab. Cirebon)</strong>
                  Jl. Pangeran Cakra Buana No. 999, Kemantren
                </li>
                <li>
                  <strong class="text-white block">Perumnas & Area CSB Mall</strong>
                  Jl. Ciremai Raya F10 • Ruko Chelsea Blue 9–10
                </li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-white mb-3 text-sm uppercase tracking-wider">Kontak & Jam Buka</h4>
              <p class="text-sm text-amber-100/80 mb-2">🕒 Setiap Hari: 09.00 – 22.00 WIB</p>
              <p class="text-sm text-amber-100/80 mb-1">📱 WA Pusat: +62 811-240-0053</p>
              <p class="text-sm text-amber-100/80 mb-3">📱 WA Tungku: +62 811-240-0068</p>
              <a href="https://www.instagram.com/redpizza.id/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors">
                <i data-lucide="instagram" class="w-4 h-4 text-amber-300"></i>
                <span>@redpizza.id</span>
              </a>
            </div>
          </div>

          <div class="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-amber-100/60">
            <p>© 2026 Red Pizza Tungku Cirebon — Website Informasi Gerai, Menu & Mini Game Interaktif.</p>
            <p>Cirebon, Jawa Barat • Italia Rasa Tungku</p>
          </div>
        </div>
      </footer>
    `;
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
};
