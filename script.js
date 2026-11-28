// FOCUS COMPUTER GENTENG — mobile navigation, reveal animation, and footer year
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
});

document.querySelectorAll(".nav-link, .nav-cta").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Highlight the current navigation section.
const sections = document.querySelectorAll("main section[id]");
const pageLinks = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      pageLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Subtle entrance animation; respects reduced-motion preferences in CSS.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Update the footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Form masukan: buat salinan teks yang dapat disimpan/dikirim manual sementara kontak resmi belum tersedia.
const feedbackForm = document.getElementById("feedback-form");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.getElementById("feedback-status");
    const data = new FormData(feedbackForm);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const category = String(data.get("category") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !category || !message) {
      status.textContent = "Mohon lengkapi nama, kategori, dan pesan masukan.";
      return;
    }

    const createdAt = new Date().toLocaleString("id-ID");
    const content = [
      "MASUKAN PELANGGAN — FOCUS COMPUTER GENTENG",
      `Tanggal: ${createdAt}`,
      `Nama: ${name}`,
      `Kontak: ${contact || "Tidak dicantumkan"}`,
      `Kategori: ${category}`,
      "",
      "Pesan:",
      message,
      "",
      "Catatan: Dokumen ini dibuat dari formulir website. Belum terkirim ke perusahaan."
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `masukan-focus-computer-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    status.textContent = "Salinan masukan berhasil diunduh ke perangkat Anda. Perlu dikirimkan secara manual kepada perusahaan; pengiriman otomatis belum aktif.";
    feedbackForm.reset();
  });
}
