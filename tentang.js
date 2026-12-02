/* ============================================================
   TENTANG & PESAN ANTAR PAGE LOGIC — FAQ & WhatsApp Booking
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  window.renderSiteChrome("tentang");

  const faqs = [
    {
      q: "Apa bedanya Red Pizza Tungku dengan Red Pizza biasa?",
      a: "Red Pizza Tungku (tersedia di gerai Jl. Cipto 157C dan Jl. Pangeran Cakra Buana 999 Sumber) mengusung konsep Italian Pizza dengan adonan tipis rendah gluten yang dipanggang di tungku panas tinggi. Sementara cabang Perumnas lebih banyak menyajikan American Pizza yang adonannya lebih tebal dan empuk."
    },
    {
      q: "Di mana saja lokasi gerai Red Pizza di Cirebon?",
      a: "Ada 4 titik utama di Cirebon: (1) Red Pizza Tungku Cipto di Jl. DR. Cipto Mangunkusumo No. 157C, (2) Red Pizza Tungku Sumber di Jl. Pangeran Cakra Buana No. 999 Kemantren, (3) Red Pizza Perumnas di Jl. Ciremai Raya F10 depan Apotek K24, dan (4) Area CSB Mall di Kompleks Ruko Chelsea Blue No. 9–10."
    },
    {
      q: "Apakah bisa pesan online tanpa datang ke lokasi?",
      a: "Bisa! Anda dapat memesan melalui aplikasi GoFood, GrabFood, dan ShopeeFood, atau menggunakan layanan pesan antar mandiri Red Antar via situs redpizza.store dan WhatsApp gerai."
    },
    {
      q: "Jam berapa gerai Red Pizza Tungku Cirebon buka?",
      a: "Mayoritas gerai buka setiap hari Senin hingga Minggu pukul 09.00 – 22.00 WIB (untuk gerai area CSB Mall beroperasi mulai pukul 10.00 – 22.00 WIB)."
    }
  ];

  const faqContainer = document.getElementById("faq-list");
  if (faqContainer) {
    faqContainer.innerHTML = faqs
      .map(
        (item, idx) => `
      <div class="bg-white rounded-2xl border border-[#ead9c5] overflow-hidden">
        <button type="button" data-faq-idx="${idx}" class="faq-toggle w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-sm text-[#23140e] hover:bg-[#fcf8f2] transition-colors">
          <span>${item.q}</span>
          <span class="faq-icon text-red-700 font-black text-lg leading-none">+</span>
        </button>
        <div class="faq-body hidden px-5 pb-4 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-[#f3e6d6] pt-3">
          ${item.a}
        </div>
      </div>
    `
      )
      .join("");

    faqContainer.querySelectorAll(".faq-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const body = btn.nextElementSibling;
        const icon = btn.querySelector(".faq-icon");
        const isHidden = body.classList.contains("hidden");
        body.classList.toggle("hidden");
        icon.textContent = isHidden ? "−" : "+";
      });
    });
  }

  const form = document.getElementById("reservation-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("res-name").value.trim();
      const type = document.getElementById("res-type").value;
      const outletId = document.getElementById("res-outlet").value;
      const notes = document.getElementById("res-notes").value.trim();
      const outlet = window.RED_PIZZA_DATA.outlets.find((o) => o.id === outletId) || window.RED_PIZZA_DATA.outlets[0];

      const msg = `Halo ${outlet.name}!\nNama: ${name}\nLayanan: ${type}\nDetail Pesanan / Catatan:\n${notes}\n\nMohon konfirmasinya. Terima kasih!`;
      window.showToast("Membuka WhatsApp " + outlet.name);
      window.open(`https://wa.me/${outlet.waNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
  }

  if (window.lucide) window.lucide.createIcons();
});
