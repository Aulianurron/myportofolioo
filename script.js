(() => {
  "use strict";

  // ==========================================
  // DATA KONTAK (ubah di sini saja)
  // ==========================================
  const myEmail = "liaanrrn@gmail.com";
  const myGithub = "https://github.com/Aulianurron";
  const myInstagram = "https://www.instagram.com/fii_qolbiee/";

  // ==========================================
  // 1. LIGHT & DARK MODE
  // ==========================================
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("aulia_theme");
  } catch (e) {}

  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const setTheme = (mode) => {
    htmlEl.setAttribute("data-theme", mode);
    try {
      localStorage.setItem("aulia_theme", mode);
    } catch (e) {}

    if (themeLabel) {
      themeLabel.textContent = mode === "dark" ? "Light" : "Dark";
    }
  };

  setTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggle?.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });

  // ==========================================
  // 2. MOBILE NAVIGATION
  // ==========================================
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  burgerBtn?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.toggle("is-open");

    burgerBtn.classList.toggle("is-open", isOpen);
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("is-open");
      burgerBtn?.classList.remove("is-open");
      burgerBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // ==========================================
  // 3. ACTIVE NAVBAR ON SCROLL
  // ==========================================
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-item");

  const updateNav = () => {
    const position = window.scrollY + 130;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute("id");

      if (position >= top && position < bottom) {
        navItems.forEach((item) => {
          item.classList.toggle(
            "active",
            item.getAttribute("href") === `#${id}`
          );
        });
      }
    });
  };

  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  // ==========================================
  // 4. SKILLS FILTER
  // ==========================================
  const chips = document.querySelectorAll(".filter-chip");
  const skillRows = document.querySelectorAll(".skill-row");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((item) => item.classList.remove("is-active"));
      chip.classList.add("is-active");

      const filter = chip.dataset.filter;

      skillRows.forEach((row) => {
        const shouldShow = filter === "all" || row.dataset.group === filter;
        row.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // ==========================================
  // 5. PROJECT DETAIL MODAL
  // ==========================================
  const projects = [
    {
      meta: "01 / UI/UX DESIGN",
      title: "WEB SKILLAGE VENTURES",
      desc: "Rancangan aplikasi web untuk membantu pesantren memasarkan produk dan jasa yang dimiliki oleh santri Skill Village.",
      points: [
        "Merancang tampilan (UI) halaman produk dan jasa santri.",
        "Menyusun alur pengguna (UX) agar pengunjung mudah menemukan produk atau jasa.",
        "Membuat prototipe interaktif di Figma.",
        "Mengumpulkan inspirasi visual dari Pinterest."
      ],
      stack: "Figma • Pinterest"
    },
    {
      meta: "02 / DESIGN",
      title: "PROJECT MANDIRI",
      desc: "Desain yang dibuat untuk mengembangkan kemampuan desain. Project mandiri ini dikerjakan saat saya duduk di kelas 10.",
      points: [
        "Latihan membuat desain antarmuka dari awal.",
        "Mempelajari tata letak, warna, dan tipografi.",
        "Belajar mandiri melalui referensi di Pinterest dan YouTube.",
        "Menjadi dasar kemampuan UI/UX yang saya pakai sekarang."
      ],
      stack: "Figma • Pinterest • YouTube"
    },
    {
      meta: "03 / FINANCE REPORT",
      title: "LAP KEUANGAN BISNIS",
      desc: "Laporan keuangan bisnis peternakan. Pada laporan ini saya berperan sebagai staf keuangan yang mencatat dan mengelola pemasukan, pengeluaran, dan laba bulanan.",
      points: [
        "Mencatat pemasukan dan pengeluaran secara rutin.",
        "Menghitung laba bulanan usaha.",
        "Menyusun laporan keuangan bulanan di Excel.",
        "Mendukung operasional bisnis nyata di bidang peternakan."
      ],
      stack: "Excel"
    }
  ];

  const backdrop = document.getElementById("detailBackdrop");
  const closeBtn = document.getElementById("detailClose");

  document.querySelectorAll(".proj-open").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();

      const project = projects[Number(btn.dataset.idx)];
      if (!project || !backdrop) return;

      document.getElementById("detailMeta").textContent = project.meta;
      document.getElementById("detailTitle").textContent = project.title;
      document.getElementById("detailDesc").textContent = project.desc;
      document.getElementById("detailStack").textContent = project.stack;

      const points = document.getElementById("detailPoints");
      points.replaceChildren();
      project.points.forEach((point) => {
        const li = document.createElement("li");
        li.textContent = point;
        points.appendChild(li);
      });

      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  const closeModal = () => {
    backdrop?.classList.remove("is-open");
    backdrop?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  closeBtn?.addEventListener("click", closeModal);

  backdrop?.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && backdrop?.classList.contains("is-open")) {
      closeModal();
    }
  });

  // ==========================================
  // 6. LINK EMAIL, GITHUB, INSTAGRAM
  // ==========================================
  document.querySelectorAll("[data-contact]").forEach((link) => {
    const type = link.dataset.contact;

    if (type === "email") {
      link.href = `mailto:${myEmail}`;
    }

    if (type === "github") {
      link.href = myGithub;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    if (type === "instagram") {
      link.href = myInstagram;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });

  // ==========================================
  // 7. CONTACT FORM — KIRIM KE EMAIL
  // ==========================================
  const form = document.getElementById("msgForm");
  const statusEl = document.getElementById("msgStatus");

  const showStatus = (text) => {
    if (statusEl) statusEl.textContent = text;
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstName = document.getElementById("firstName")?.value.trim() || "";
    const lastName = document.getElementById("lastName")?.value.trim() || "";
    const senderEmail = document.getElementById("senderEmail")?.value.trim() || "";
    const phone = document.getElementById("senderPhone")?.value.trim() || "";
    const message = document.getElementById("senderMsg")?.value.trim() || "";

    const fullName = `${firstName} ${lastName}`.trim();

    if (!firstName || !senderEmail || !message) {
      showStatus("Mohon lengkapi nama, email, dan pesan terlebih dahulu.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail)) {
      showStatus("Format email belum benar. Silakan periksa kembali.");
      return;
    }

    const subject = encodeURIComponent(`Pesan Portfolio dari ${fullName}`);

    const body = encodeURIComponent(
`Halo Aulia,

Saya ingin menghubungi kamu melalui website portfolio.

Nama: ${fullName}
Email: ${senderEmail}
Nomor Telepon: ${phone || "-"}

Pesan:
${message}

Terima kasih.`
    );

    // Buka Gmail di browser dengan pesan yang sudah terisi
    const gmailLink =
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(myEmail)}` +
      `&su=${subject}&body=${body}`;

    const win = window.open(gmailLink, "_blank", "noopener");

    if (win) {
      showStatus("Membuka Gmail... tekan Kirim di Gmail untuk mengirim pesan.");
    } else {
      // Jika popup diblokir, pakai aplikasi email bawaan perangkat
      showStatus("Membuka aplikasi email...");
      window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
    }
  });

  // ==========================================
  // 8. FOOTER TAHUN OTOMATIS
  // ==========================================
  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
})();