/* ============================================================
   MINI GAME: CHEF TUNGKU CIREBON
   Buat pizza sesuai pesanan pelanggan -> Panggang di Tungku -> Antar!
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  window.renderSiteChrome("minigame");

  const TOPPINGS = [
    { id: "smoked_beef", name: "Smoked Beef", emoji: "🥓", color: "#b71c1c" },
    { id: "minced_beef", name: "Daging Sapi", emoji: "🥩", color: "#6d291d" },
    { id: "sausage", name: "Sosis Sapi", emoji: "🌭", color: "#c64b2c" },
    { id: "pepperoni", name: "Pepperoni", emoji: "🔴", color: "#d32f2f" },
    { id: "mushroom", name: "Jamur", emoji: "🍄", color: "#a1887f" },
    { id: "veggie", name: "Paprika", emoji: "🫑", color: "#43a047" },
    { id: "olive", name: "Black Olive", emoji: "🫒", color: "#263238" },
    { id: "basil", name: "Daun Basil", emoji: "🌿", color: "#2e7d32" },
    { id: "egg", name: "Telur", emoji: "🍳", color: "#fdd835" }
  ];

  const RECIPES = [
    {
      id: "traffic_light",
      name: "Traffic Light Pizza",
      price: 79000,
      sauce: "tomato",
      cheese: "mozzarella",
      toppings: ["smoked_beef", "veggie", "olive"],
      quote: "Chef, pesan Traffic Light Pizza yang pinggirannya renyah ya!"
    },
    {
      id: "meat_lover",
      name: "Meat Lover Tungku",
      price: 73000,
      sauce: "tomato",
      cheese: "mozzarella",
      toppings: ["minced_beef", "sausage", "mushroom"],
      quote: "Saya mau Meat Lover yang daging dan jamurnya melimpah!"
    },
    {
      id: "margherita",
      name: "Margherita Classic",
      price: 65000,
      sauce: "tomato",
      cheese: "mozzarella",
      toppings: ["basil"],
      quote: "Yang klasik aja Chef, Margherita dengan daun basil harum!"
    },
    {
      id: "carbonara",
      name: "Carbonara Pizza",
      price: 62500,
      sauce: "carbonara",
      cheese: "mozzarella",
      toppings: ["smoked_beef", "egg"],
      quote: "Lagi pengen Carbonara Pizza creamy pakai smoked beef & telur!"
    },
    {
      id: "truffle",
      name: "Truffle Pizza",
      price: 82000,
      sauce: "tomato",
      cheese: "mozzarella",
      toppings: ["mushroom", "egg"],
      quote: "Truffle Pizza satu ya, jangan sampai telurnya gosong!"
    },
    {
      id: "quattro",
      name: "Quattro Formaggi",
      price: 76000,
      sauce: "tomato",
      cheese: "four_cheese",
      toppings: ["basil"],
      quote: "Pecinta keju nih! Tolong buatkan Quattro Formaggi 4-Cheese ya!"
    },
    {
      id: "pepperoni",
      name: "Pepperoni Crunch",
      price: 69000,
      sauce: "tomato",
      cheese: "mozzarella",
      toppings: ["pepperoni", "olive"],
      quote: "Pepperoni Crunch ditambah black olive biar makin gurih, Chef!"
    }
  ];

  const CUSTOMERS = [
    { name: "Kang Dimas", avatar: "👨🏻" },
    { name: "Teh Sari", avatar: "👩🏻" },
    { name: "Mbak Rina", avatar: "👩🏽‍💼" },
    { name: "Mas Fajar", avatar: "🧑🏻‍🎓" },
    { name: "Ibu Dewi", avatar: "🧕🏽" },
    { name: "Pak Hendra", avatar: "🧔🏻" }
  ];

  // State
  let soundEnabled = true;
  let audioCtx = null;

  let gameMode = "chill"; // "rush" | "chill"
  let timeLeft = 120;
  let timerInterval = null;
  let bakeInterval = null;
  let patienceInterval = null;

  let score = 0;
  let cash = 0;
  let servedCount = 0;
  let combo = 0;
  let orderCounter = 1;
  let highScore = Number(localStorage.getItem("red_pizza_tungku_highscore") || 0);

  let currentOrder = null;
  let currentCustomer = null;
  let patience = 100;

  // Current Pizza Build State
  let pizza = createEmptyPizza();
  let selectedToppingTool = null;

  function createEmptyPizza() {
    return {
      doughLevel: 0, // 0..3 (3 = flattened thin crust)
      sauce: null, // "tomato" | "carbonara"
      cheese: null, // "mozzarella" | "four_cheese"
      toppings: [], // array of { id, x, y, r }
      toppingCounts: {}, // { id: count }
      baking: false,
      baked: false,
      bakeProgress: 0 // 0..100
    };
  }

  // Synthesized sound helper (safe offline)
  function playTone(freq, duration = 0.08, type = "sine", vol = 0.08) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore if browser blocks audio before interaction
    }
  }

  // DOM refs
  const canvas = document.getElementById("pizza-canvas");
  const ctx = canvas.getContext("2d");

  function renderToppingsTray() {
    const tray = document.getElementById("toppings-tray");
    tray.innerHTML = TOPPINGS.map(
      (t) => `
      <button type="button" data-topping-id="${t.id}" class="ingredient-btn p-2.5 rounded-2xl border-2 border-[#ead9c5] bg-[#fcf8f2] flex flex-col items-center text-center hover:border-red-400">
        <span class="text-xl">${t.emoji}</span>
        <span class="text-[11px] font-bold text-[#23140e] mt-0.5 leading-tight">${t.name}</span>
      </button>
    `
    ).join("");

    tray.querySelectorAll("[data-topping-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-topping-id");
        if (pizza.doughLevel < 3) {
          window.showToast("Pipihkan adonan terlebih dahulu (3x)!", "error");
          return;
        }
        if (pizza.baking || pizza.baked) {
          window.showToast("Pizza sudah masuk / selesai dari tungku!", "error");
          return;
        }
        selectedToppingTool = id;
        tray.querySelectorAll("[data-topping-id]").forEach((b) => b.classList.remove("selected-tool"));
        btn.classList.add("selected-tool");

        // Also scatter a generous handful immediately so 1-click feels super responsive!
        addToppingPieces(id, 4);
        playTone(540, 0.06, "triangle");
      });
    });
  }

  function addToppingPieces(id, count = 3, clickX = null, clickY = null) {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const maxRadius = 112;

    for (let i = 0; i < count; i++) {
      let x, y;
      if (clickX !== null && clickY !== null && i === 0) {
        x = clickX;
        y = clickY;
      } else {
        const angle = Math.random() * Math.PI * 2;
        const dist = 20 + Math.random() * (maxRadius - 25);
        x = cx + Math.cos(angle) * dist;
        y = cy + Math.sin(angle) * dist;
      }
      pizza.toppings.push({ id, x, y, rot: Math.random() * Math.PI * 2 });
    }
    pizza.toppingCounts[id] = (pizza.toppingCounts[id] || 0) + count;
    drawPizza();
    renderTicketChecklist();
    updateStepIndicators();
  }

  // Canvas Click Handler (Flatten dough or place selected topping at cursor)
  canvas.addEventListener("click", (e) => {
    if (pizza.baking || pizza.baked) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    if (pizza.doughLevel < 3) {
      flattenDoughStep();
      return;
    }

    if (selectedToppingTool) {
      const dx = x - canvas.width / 2;
      const dy = y - canvas.height / 2;
      if (Math.hypot(dx, dy) <= 122) {
        addToppingPieces(selectedToppingTool, 2, x, y);
        playTone(620, 0.05, "triangle");
      } else {
        window.showToast("Taruh topping di atas adonan pizza ya!", "error");
      }
    }
  });

  function flattenDoughStep() {
    if (pizza.doughLevel >= 3) return;
    pizza.doughLevel++;
    playTone(260 + pizza.doughLevel * 70, 0.08, "sine");
    document.getElementById("dough-progress-label").textContent = `${pizza.doughLevel}/3`;
    drawPizza();
    renderTicketChecklist();
    updateStepIndicators();
  }

  document.getElementById("btn-flatten-dough").addEventListener("click", flattenDoughStep);

  document.getElementById("btn-reset-pizza").addEventListener("click", () => {
    if (pizza.baking) stopBaking();
    pizza = createEmptyPizza();
    selectedToppingTool = null;
    document.querySelectorAll(".ingredient-btn").forEach((b) => b.classList.remove("selected-tool"));
    document.getElementById("dough-progress-label").textContent = "0/3";
    document.getElementById("bake-progress-bar").style.width = "0%";
    document.getElementById("bake-percent-label").textContent = "0%";
    document.getElementById("oven-status-badge").textContent = "Siap Panas";
    document.getElementById("oven-pizza-indicator").classList.add("hidden");
    document.getElementById("btn-bake-toggle").textContent = "🔥 Masukkan ke Tungku!";
    drawPizza();
    renderTicketChecklist();
    updateStepIndicators();
    window.showToast("Adonan diulang dari awal");
  });

  // Sauce & Cheese buttons
  document.querySelectorAll('#sauce-cheese-tray [data-action="sauce"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      if (pizza.doughLevel < 3) {
        window.showToast("Pipihkan adonan terlebih dahulu (3x)!", "error");
        return;
      }
      if (pizza.baking || pizza.baked) return;
      pizza.sauce = btn.getAttribute("data-val");
      playTone(440, 0.07, "sine");
      drawPizza();
      renderTicketChecklist();
      updateStepIndicators();
    });
  });

  document.querySelectorAll('#sauce-cheese-tray [data-action="cheese"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      if (pizza.doughLevel < 3) {
        window.showToast("Pipihkan adonan terlebih dahulu (3x)!", "error");
        return;
      }
      if (pizza.baking || pizza.baked) return;
      pizza.cheese = btn.getAttribute("data-val");
      playTone(520, 0.07, "sine");
      drawPizza();
      renderTicketChecklist();
      updateStepIndicators();
    });
  });

  // Baking inside Wood-Fired Brick Oven
  const bakeBtn = document.getElementById("btn-bake-toggle");
  bakeBtn.addEventListener("click", () => {
    if (pizza.baked) {
      window.showToast("Pizza sudah matang! Klik tombol Berikan Pizza ke Pelanggan.", "error");
      return;
    }
    if (pizza.doughLevel < 3) {
      window.showToast("Adonan harus dipipihkan dulu sebelum masuk tungku!", "error");
      return;
    }
    if (!pizza.baking) {
      startBaking();
    } else {
      stopBaking();
    }
  });

  function startBaking() {
    pizza.baking = true;
    document.getElementById("oven-pizza-indicator").classList.remove("hidden");
    document.getElementById("oven-status-badge").textContent = "Sedang Memanggang...";
    bakeBtn.textContent = "🍕 Keluarkan dari Tungku Sekarang!";
    bakeBtn.className = "w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#23140e] font-extrabold text-xs shadow-lg transition-all";
    updateStepIndicators();

    clearInterval(bakeInterval);
    bakeInterval = setInterval(() => {
      pizza.bakeProgress = Math.min(100, pizza.bakeProgress + 1.6);
      const pct = Math.round(pizza.bakeProgress);
      document.getElementById("bake-progress-bar").style.width = pct + "%";
      document.getElementById("bake-percent-label").textContent = pct + "%";

      if (pct >= 48 && pct <= 82) {
        document.getElementById("oven-status-badge").textContent = "🌟 Renyah Sempurna!";
      } else if (pct > 82) {
        document.getElementById("oven-status-badge").textContent = "🔥 Awas Gosong!";
      }

      drawPizza();

      if (pizza.bakeProgress >= 100) {
        stopBaking();
        window.showToast("Waduh, kelamaan di tungku sampai gosong!", "error");
      }
    }, 90);
  }

  function stopBaking() {
    clearInterval(bakeInterval);
    pizza.baking = false;
    pizza.baked = true;
    document.getElementById("oven-pizza-indicator").classList.add("hidden");
    document.getElementById("oven-status-badge").textContent =
      pizza.bakeProgress >= 48 && pizza.bakeProgress <= 82 ? "✅ Matang Tungku Pas" : pizza.bakeProgress < 48 ? "⚠️ Kurang Matang" : "🖤 Gosong";
    bakeBtn.textContent = "✓ Sudah Keluar dari Tungku";
    bakeBtn.className = "w-full py-3 rounded-xl bg-stone-700 text-stone-300 font-bold text-xs cursor-default";
    playTone(880, 0.14, "triangle", 0.12);
    drawPizza();
    renderTicketChecklist();
    updateStepIndicators();
  }

  // Draw Pizza on HTML5 Canvas
  function drawPizza() {
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    ctx.clearRect(0, 0, w, h);

    // Wooden Peel Board
    ctx.save();
    ctx.fillStyle = "#d9a973";
    ctx.beginPath();
    ctx.arc(cx, cy, 152, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#b57f48";
    ctx.lineWidth = 6;
    ctx.stroke();

    // Subtle wood grain lines
    ctx.strokeStyle = "rgba(120, 72, 28, 0.16)";
    ctx.lineWidth = 2;
    for (let y = cy - 110; y <= cy + 110; y += 26) {
      ctx.beginPath();
      ctx.moveTo(cx - 120, y);
      ctx.lineTo(cx + 120, y);
      ctx.stroke();
    }
    ctx.restore();

    // Dough radius expands with doughLevel (0 -> 58, 1 -> 86, 2 -> 112, 3 -> 134)
    const radii = [56, 86, 114, 134];
    const r = radii[pizza.doughLevel];

    // Crust color shifts based on bakeProgress
    let crustColor = "#f7e5c3";
    let innerColor = "#fcf2dc";
    if (pizza.bakeProgress > 20) {
      const t = Math.min(1, pizza.bakeProgress / 85);
      crustColor = pizza.bakeProgress > 82 ? "#3b2316" : t > 0.5 ? "#c97a32" : "#e8b976";
      innerColor = pizza.bakeProgress > 82 ? "#593521" : "#f5d79b";
    }

    // Draw Dough
    ctx.save();
    ctx.fillStyle = crustColor;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Rim highlight / blister marks when baked
    ctx.fillStyle = innerColor;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(10, r - 11), 0, Math.PI * 2);
    ctx.fill();

    if (pizza.bakeProgress >= 45) {
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const bx = cx + Math.cos(ang) * (r - 6);
        const by = cy + Math.sin(ang) * (r - 6);
        ctx.fillStyle = pizza.bakeProgress > 82 ? "#1b0e08" : "#78350f";
        ctx.beginPath();
        ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    if (pizza.doughLevel < 3) return;

    // Draw Sauce
    if (pizza.sauce) {
      ctx.save();
      ctx.fillStyle = pizza.sauce === "tomato" ? "#c62828" : "#f3e2b3";
      ctx.beginPath();
      ctx.arc(cx, cy, r - 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw Cheese
    if (pizza.cheese) {
      ctx.save();
      ctx.fillStyle = pizza.cheese === "mozzarella" ? "rgba(255, 241, 168, 0.9)" : "rgba(255, 213, 79, 0.92)";
      for (let i = 0; i < 38; i++) {
        const ang = (i * 137.5 * Math.PI) / 180;
        const dist = Math.sqrt(i / 38) * (r - 24);
        const x = cx + Math.cos(ang) * dist;
        const y = cy + Math.sin(ang) * dist;
        ctx.beginPath();
        ctx.ellipse(x, y, 11, 6, ang, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Draw Toppings
    pizza.toppings.forEach((tp) => {
      ctx.save();
      ctx.translate(tp.x, tp.y);
      ctx.rotate(tp.rot);
      if (tp.id === "pepperoni") {
        ctx.fillStyle = "#b71c1c";
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ef9a9a";
        ctx.beginPath();
        ctx.arc(-3, -2, 2, 0, Math.PI * 2);
        ctx.arc(3, 2, 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (tp.id === "smoked_beef") {
        ctx.fillStyle = "#9e2a2b";
        ctx.fillRect(-10, -5, 20, 10);
      } else if (tp.id === "minced_beef") {
        ctx.fillStyle = "#5c2b1a";
        ctx.beginPath();
        ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (tp.id === "sausage") {
        ctx.fillStyle = "#d96b43";
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#8d3216";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (tp.id === "mushroom") {
        ctx.fillStyle = "#bcaaa4";
        ctx.beginPath();
        ctx.arc(0, -2, 7.5, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#d7ccc8";
        ctx.fillRect(-2.5, -2, 5, 7);
      } else if (tp.id === "veggie") {
        ctx.strokeStyle = "#2e7d32";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 1.3);
        ctx.stroke();
      } else if (tp.id === "olive") {
        ctx.strokeStyle = "#212121";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.stroke();
      } else if (tp.id === "basil") {
        ctx.fillStyle = "#2e7d32";
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 5, 0.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (tp.id === "egg") {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffb300";
        ctx.beginPath();
        ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    // Slice lines after baked
    if (pizza.baked) {
      ctx.save();
      ctx.strokeStyle = "rgba(62, 27, 14, 0.35)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
        ctx.lineTo(cx - Math.cos(ang) * r, cy - Math.sin(ang) * r);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function updateStepIndicators() {
    let activeStep = 1;
    if (pizza.doughLevel >= 3) activeStep = 2;
    if (pizza.doughLevel >= 3 && pizza.sauce && pizza.cheese) activeStep = 3;
    const reqMet = currentOrder && currentOrder.toppings.every((tid) => (pizza.toppingCounts[tid] || 0) > 0);
    if (activeStep === 3 && reqMet) activeStep = 4;
    if (pizza.baking) activeStep = 4;
    if (pizza.baked) activeStep = 5;

    document.querySelectorAll(".kstep").forEach((el) => {
      const stepNum = Number(el.getAttribute("data-kstep"));
      if (stepNum < activeStep) {
        el.className = "kstep px-2 py-2 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-200";
      } else if (stepNum === activeStep) {
        el.className = "kstep px-2 py-2 rounded-xl bg-red-600 text-white shadow";
      } else {
        el.className = "kstep px-2 py-2 rounded-xl bg-stone-100 text-stone-500";
      }
    });

    const instr = document.getElementById("canvas-instruction");
    const serveBtn = document.getElementById("btn-serve-customer");
    const serveHint = document.getElementById("serve-hint");

    if (pizza.doughLevel < 3) {
      instr.textContent = "Klik adonan (atau tombol Pipihkan) sampai 3/3 untuk membuat adonan tipis tungku.";
    } else if (!pizza.sauce || !pizza.cheese) {
      instr.textContent = "Pilih Saus & Keju sesuai struk pesanan di panel kiri.";
    } else if (!pizza.baking && !pizza.baked) {
      instr.textContent = "Taburkan topping pesanan, lalu klik 'Masukkan ke Tungku!' di kanan.";
    } else if (pizza.baking) {
      instr.textContent = "Tunggu suhu naik ke Zona Hijau (48%–82%), lalu klik 'Keluarkan dari Tungku!'";
    } else {
      instr.textContent = "Pizza sudah siap di kotak! Klik 'Berikan Pizza ke Pelanggan!' di kiri.";
    }

    if (pizza.baked) {
      serveBtn.disabled = false;
      serveHint.textContent = "Klik tombol hijau di atas untuk mengantar pizza ke " + currentCustomer.name + "!";
    } else {
      serveBtn.disabled = true;
      serveHint.textContent = "Panggang pizza di tungku terlebih dahulu sebelum diantar.";
    }
  }

  function renderTicketChecklist() {
    if (!currentOrder) return;
    const sauceLabel = currentOrder.sauce === "tomato" ? "Saus Tomat Italia" : "Krim Carbonara";
    const cheeseLabel = currentOrder.cheese === "mozzarella" ? "Keju Mozzarella" : "4-Cheese Mix";

    const rows = [
      {
        label: "Adonan Tipis Tungku (3/3)",
        done: pizza.doughLevel >= 3
      },
      {
        label: `Saus: ${sauceLabel}`,
        done: pizza.sauce === currentOrder.sauce
      },
      {
        label: `Keju: ${cheeseLabel}`,
        done: pizza.cheese === currentOrder.cheese
      },
      ...currentOrder.toppings.map((tid) => {
        const tObj = TOPPINGS.find((t) => t.id === tid);
        return {
          label: `Topping: ${tObj.emoji} ${tObj.name}`,
          done: (pizza.toppingCounts[tid] || 0) > 0
        };
      }),
      {
        label: "Panggang di Tungku (Zona Hijau)",
        done: pizza.baked && pizza.bakeProgress >= 48 && pizza.bakeProgress <= 82
      }
    ];

    document.getElementById("ticket-checklist").innerHTML = rows
      .map(
        (r) => `
      <div class="flex items-center justify-between px-3 py-2 rounded-xl ${
        r.done ? "bg-emerald-50 text-emerald-900 border border-emerald-200" : "bg-stone-50 text-stone-700 border border-stone-200"
      }">
        <span class="font-semibold">${r.label}</span>
        <span>${r.done ? "✅" : "⬜"}</span>
      </div>
    `
      )
      .join("");
  }

  function spawnNextCustomer() {
    currentOrder = RECIPES[Math.floor(Math.random() * RECIPES.length)];
    currentCustomer = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
    patience = 100;

    pizza = createEmptyPizza();
    selectedToppingTool = null;
    document.querySelectorAll(".ingredient-btn").forEach((b) => b.classList.remove("selected-tool"));
    document.getElementById("dough-progress-label").textContent = "0/3";
    document.getElementById("bake-progress-bar").style.width = "0%";
    document.getElementById("bake-percent-label").textContent = "0%";
    document.getElementById("oven-status-badge").textContent = "Siap Panas";
    document.getElementById("oven-pizza-indicator").classList.add("hidden");
    bakeBtn.textContent = "🔥 Masukkan ke Tungku!";
    bakeBtn.className = "w-full py-3 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 hover:brightness-110 text-white font-extrabold text-xs shadow-lg transition-all";

    document.getElementById("customer-avatar").textContent = currentCustomer.avatar;
    document.getElementById("customer-name").textContent = currentCustomer.name;
    document.getElementById("customer-quote").textContent = `"${currentOrder.quote}"`;
    document.getElementById("order-badge").textContent = `Pesanan #${orderCounter}`;
    document.getElementById("ticket-pizza-name").textContent = currentOrder.name;
    document.getElementById("ticket-price").textContent = window.formatIDR(currentOrder.price);

    updatePatienceUI();
    drawPizza();
    renderTicketChecklist();
    updateStepIndicators();
  }

  function updatePatienceUI() {
    const bar = document.getElementById("patience-bar");
    const txt = document.getElementById("patience-text");
    const p = Math.max(0, Math.round(patience));
    txt.textContent = p + "%";
    bar.style.width = p + "%";
    bar.className =
      "h-full transition-all duration-300 " +
      (p > 55 ? "bg-emerald-500" : p > 25 ? "bg-amber-500" : "bg-red-600");
  }

  // Serve Pizza to Customer & Evaluate
  document.getElementById("btn-serve-customer").addEventListener("click", () => {
    if (!pizza.baked) return;

    let points = 0;
    const checks = [];

    // 1. Sauce
    const sauceOk = pizza.sauce === currentOrder.sauce;
    if (sauceOk) points += 20;
    checks.push({ label: "Saus Dasar", ok: sauceOk, msg: sauceOk ? "Sesuai pesanan (+20)" : "Saus kurang tepat (+0)" });

    // 2. Cheese
    const cheeseOk = pizza.cheese === currentOrder.cheese;
    if (cheeseOk) points += 20;
    checks.push({ label: "Pilihan Keju", ok: cheeseOk, msg: cheeseOk ? "Lumer pas (+20)" : "Keju kurang tepat (+0)" });

    // 3. Required toppings & extra wrong toppings
    const missing = currentOrder.toppings.filter((tid) => !(pizza.toppingCounts[tid] > 0));
    const extras = Object.keys(pizza.toppingCounts).filter(
      (tid) => pizza.toppingCounts[tid] > 0 && !currentOrder.toppings.includes(tid)
    );
    const toppingsOk = missing.length === 0 && extras.length === 0;
    if (toppingsOk) {
      points += 35;
      checks.push({ label: "Topping Pesanan", ok: true, msg: "Lengkap & akurat (+35)" });
    } else {
      const partial = Math.max(0, 35 - missing.length * 15 - extras.length * 10);
      points += partial;
      checks.push({
        label: "Topping Pesanan",
        ok: false,
        msg: `Kurang ${missing.length}, salah ${extras.length} (+${partial})`
      });
    }

    // 4. Oven Bake Level
    const pct = Math.round(pizza.bakeProgress);
    let bakeOk = false;
    if (pct >= 48 && pct <= 82) {
      points += 25;
      bakeOk = true;
      checks.push({ label: "Tungku Kayu", ok: true, msg: `Crispy Sempurna ${pct}% (+25)` });
    } else if (pct < 48) {
      points += 8;
      checks.push({ label: "Tungku Kayu", ok: false, msg: `Masih kurang matang ${pct}% (+8)` });
    } else {
      checks.push({ label: "Tungku Kayu", ok: false, msg: `Terlalu gosong ${pct}% (+0)` });
    }

    // Patience / Combo bonus
    if (points >= 90) {
      combo++;
      points += combo * 10;
    } else {
      combo = 0;
    }

    const earnedCash = points >= 80 ? currentOrder.price + 10000 : Math.round(currentOrder.price * (points / 100));
    score += points;
    cash += earnedCash;
    servedCount++;
    orderCounter++;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("red_pizza_tungku_highscore", String(highScore));
    }

    updateHUD();
    showResultModal(points, earnedCash, checks);
  });

  function showResultModal(points, earnedCash, checks) {
    const modal = document.getElementById("result-modal");
    const emojiEl = document.getElementById("modal-emoji");
    const titleEl = document.getElementById("modal-title");
    const subEl = document.getElementById("modal-subtitle");

    if (points >= 95) {
      emojiEl.textContent = "🤩";
      titleEl.textContent = `Sempurna! +${points} Poin`;
      subEl.textContent = `${currentCustomer.name} sangat terkesan & memberi tip ekstra!`;
      playTone(784, 0.12, "triangle");
    } else if (points >= 65) {
      emojiEl.textContent = "😊";
      titleEl.textContent = `Lezat! +${points} Poin`;
      subEl.textContent = `${currentCustomer.name} cukup puas dengan pizza tungkumu.`;
      playTone(587, 0.1, "sine");
    } else {
      emojiEl.textContent = "😅";
      titleEl.textContent = `Perlu Teliti Lagi (+${points} Poin)`;
      subEl.textContent = `${currentCustomer.name} berharap pesanannya lebih pas di porsi berikutnya.`;
      playTone(220, 0.16, "sawtooth");
    }

    document.getElementById("modal-breakdown").innerHTML =
      checks
        .map(
          (c) => `
        <div class="flex items-center justify-between">
          <span class="font-bold text-stone-700">${c.ok ? "✅" : "⚠️"} ${c.label}</span>
          <span class="${c.ok ? "text-emerald-700 font-bold" : "text-red-700 font-semibold"}">${c.msg}</span>
        </div>
      `
        )
        .join("") +
      `<div class="pt-2 mt-2 border-t border-[#ead9c5] flex items-center justify-between font-extrabold text-[#23140e]">
        <span>Pendapatan Diterima:</span>
        <span class="text-emerald-700">${window.formatIDR(earnedCash)}</span>
      </div>`;

    modal.classList.remove("hidden");
  }

  document.getElementById("btn-next-customer").addEventListener("click", () => {
    document.getElementById("result-modal").classList.add("hidden");
    spawnNextCustomer();
  });

  function updateHUD() {
    document.getElementById("hud-score").textContent = score;
    document.getElementById("hud-cash").textContent = window.formatIDR(cash);
    document.getElementById("hud-served").textContent = servedCount;
    document.getElementById("hud-highscore").textContent = highScore;

    const comboEl = document.getElementById("hud-combo");
    if (combo >= 2) {
      comboEl.textContent = `🔥 Combo x${combo}!`;
      comboEl.classList.remove("hidden");
    } else {
      comboEl.classList.add("hidden");
    }
  }

  function startMode(mode) {
    clearInterval(timerInterval);
    clearInterval(patienceInterval);
    clearInterval(bakeInterval);
    document.getElementById("shift-end-modal").classList.add("hidden");
    document.getElementById("result-modal").classList.add("hidden");

    gameMode = mode;
    score = 0;
    cash = 0;
    servedCount = 0;
    combo = 0;
    orderCounter = 1;
    timeLeft = 120;

    updateHUD();
    spawnNextCustomer();

    if (mode === "rush") {
      document.getElementById("hud-timer").textContent = "02:00";
      timerInterval = setInterval(() => {
        timeLeft--;
        const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
        const secs = String(timeLeft % 60).padStart(2, "0");
        document.getElementById("hud-timer").textContent = `${mins}:${secs}`;
        if (timeLeft <= 0) {
          endRushShift();
        }
      }, 1000);

      patienceInterval = setInterval(() => {
        patience = Math.max(0, patience - 1.2);
        updatePatienceUI();
        if (patience <= 0) {
          combo = 0;
          orderCounter++;
          window.showToast(`${currentCustomer.name} pergi karena terlalu lama menunggu!`, "error");
          spawnNextCustomer();
        }
      }, 1000);
      window.showToast("Mode Rush dimulai! Layani sebanyak mungkin dalam 2 menit!");
    } else {
      document.getElementById("hud-timer").textContent = "∞ Santai";
      window.showToast("Mode Santai aktif — nikmati membuat pizza tanpa batas waktu!");
    }
  }

  function endRushShift() {
    clearInterval(timerInterval);
    clearInterval(patienceInterval);
    clearInterval(bakeInterval);
    document.getElementById("end-score").textContent = score;
    document.getElementById("end-served").textContent = servedCount;
    document.getElementById("end-cash").textContent = window.formatIDR(cash);
    document.getElementById("end-rank").textContent =
      score >= 400
        ? "Peringkat: Master Chef Tungku Cirebon! 🏆"
        : score >= 200
        ? "Peringkat: Koki Handal Jl. Cipto! 🔥"
        : "Peringkat: Asisten Dapur Tungku 🍕";
    document.getElementById("shift-end-modal").classList.remove("hidden");
  }

  document.getElementById("btn-start-rush").addEventListener("click", () => startMode("rush"));
  document.getElementById("btn-start-chill").addEventListener("click", () => startMode("chill"));
  document.getElementById("btn-replay-rush").addEventListener("click", () => startMode("rush"));
  document.getElementById("btn-switch-chill").addEventListener("click", () => startMode("chill"));

  document.getElementById("btn-sound-toggle").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    document.getElementById("sound-label").textContent = soundEnabled ? "Suara: Nyala" : "Suara: Mati";
  });

  renderToppingsTray();
  updateHUD();
  startMode("chill");
  if (window.lucide) window.lucide.createIcons();
});
