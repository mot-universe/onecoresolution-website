/* ==========================================================================
   One Core Solution — Configuration & Interactive UI
   Ubah nomor WhatsApp dan email di SITE_CONFIG sebelum dipublikasikan.
   ========================================================================== */
const SITE_CONFIG = {
  brand: "One Core Solution",
  domain: "onecore.mot-universe.com",
  whatsappNumber: "6281200000000", // Ganti ke nomor WhatsApp bisnis aktif (tanpa + atau spasi)
  email: "halo@onecore.mot-universe.com", // Ganti ke email aktif bisnis Anda
  location: "Indonesia (Remote-First)",
};

const COMPARE_DATA = {
  ops: {
    beforeTitle: "Data order, stok, & rekap masih tercecer",
    beforeItems: [
      "Riwayat transaksi tersebar di chat, nota foto, dan spreadsheet terpisah.",
      "Owner harus menanyakan status pekerjaan satu per satu setiap sore.",
      "Rawan selisih hitung atau pesanan terlewat saat volume mulai naik.",
      "Aplikasi siap pakai di pasaran terlalu kaku atau penuh fitur yang tidak dipakai.",
    ],
    afterTitle: "Satu alur kerja rapi sesuai kebiasaan tim",
    afterItems: [
      "Pencatatan order, stok, atau laporan lapangan masuk ke satu layar yang terstruktur.",
      "Ringkasan harian dan status pekerjaan bisa dicek langsung dari web atau HP.",
      "Alur input dipangkas mengikuti kebiasaan nyata tim agar cepat diadopsi.",
      "Tanpa biaya lisensi per kursi bulanan yang membengkak saat tim bertambah.",
    ],
  },
  mvp: {
    beforeTitle: "Ide tertunda karena proyek terasa terlalu besar",
    beforeItems: [
      "Proposal agensi besar memakan waktu berbulan-bulan dengan biaya awal tinggi.",
      "Fitur sampingan menumpuk sebelum inti masalah benar-benar teruji ke pengguna.",
      "Sulit menunjukkan gambaran aplikasi nyata kepada calon klien atau mitra.",
      "Komunikasi terputus lewat banyak lapis account manager.",
    ],
    afterTitle: "Versi kerja fokus untuk validasi cepat",
    afterItems: [
      "Scope dikunci pada fitur inti agar versi pertama siap diuji dalam hitungan minggu.",
      "Prototipe alur layar disepakati sejak awal sebelum penulisan kode penuh.",
      "Diskusi langsung dengan pembuat sistem untuk keputusan teknis yang cepat.",
      "Pondasi kode rapi sehingga siap dilanjutkan ke fase berikutnya saat valid.",
    ],
  },
  desktop: {
    beforeTitle: "Pekerjaan berulang menyita jam kerja tiap minggu",
    beforeItems: [
      "Input puluhan baris data manual satu per satu di browser atau Excel.",
      "Pengolahan file lokal, laporan, atau rekap rutin rawan salah ketik.",
      "Bergantung pada alat eksternal yang lambat atau menuntut upload data sensitif.",
      "Staf menghabiskan waktu di tugas administratif daripada melayani pelanggan.",
    ],
    afterTitle: "Alat lokal cepat yang bekerja di komputer Anda",
    afterItems: [
      "Proses berulang diringkas menjadi beberapa klik melalui antarmuka sederhana.",
      "Mendukung mode local-first / offline sehingga data sensitif tetap di perangkat.",
      "Terintegrasi dengan file kerja harian Anda tanpa perlu mengetik perintah rumit.",
      "Menghemat waktu kerja berulang sejak hari pertama dipakai.",
    ],
  },
};

(function init() {
  // Populate dynamic links from SITE_CONFIG
  const directEmailLinks = document.querySelectorAll("[data-config-email]");
  directEmailLinks.forEach((el) => {
    el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
    if (el.hasAttribute("data-config-text")) {
      el.textContent = SITE_CONFIG.email;
    }
  });

  const directWaLinks = document.querySelectorAll("[data-config-wa]");
  directWaLinks.forEach((el) => {
    const presetText = encodeURIComponent(
      `Halo One Core Solution, saya ingin berdiskusi tentang pembuatan aplikasi custom.`
    );
    el.setAttribute("href", `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${presetText}`);
  });

  // Mobile Menu Toggle
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hero Device Stage Focus Tabs
  const stage = document.getElementById("deviceStage");
  const stageTabs = document.querySelectorAll(".stage-tab");
  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const focus = tab.dataset.focus || "all";
      stageTabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      if (stage) stage.setAttribute("data-focus", focus);
    });
  });

  // Problem vs Solution Tabs
  const compareTabs = document.querySelectorAll(".compare-tab");
  const beforeTitleEl = document.getElementById("beforeTitle");
  const beforeListEl = document.getElementById("beforeList");
  const afterTitleEl = document.getElementById("afterTitle");
  const afterListEl = document.getElementById("afterList");

  function renderCompare(key) {
    const d = COMPARE_DATA[key];
    if (!d || !beforeTitleEl || !afterTitleEl) return;
    beforeTitleEl.textContent = d.beforeTitle;
    afterTitleEl.textContent = d.afterTitle;

    beforeListEl.innerHTML = d.beforeItems
      .map(
        (text) =>
          `<li><span class="list-icon" aria-hidden="true">×</span><span>${text}</span></li>`
      )
      .join("");

    afterListEl.innerHTML = d.afterItems
      .map(
        (text) =>
          `<li><span class="list-icon" aria-hidden="true">✓</span><span>${text}</span></li>`
      )
      .join("");
  }

  compareTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      compareTabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      renderCompare(tab.dataset.compare);
    });
  });
  renderCompare("ops");

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    const panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;

    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const oBtn = other.querySelector(".faq-q");
        const oPanel = other.querySelector(".faq-a");
        if (oBtn) oBtn.setAttribute("aria-expanded", "false");
        if (oPanel) oPanel.style.maxHeight = null;
      });
      if (willOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  // Scrollspy active nav highlight
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navAnchors.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
  }

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Consultation Brief Modal
  const modalBackdrop = document.getElementById("briefModal");
  const closeBtn = document.getElementById("modalClose");
  const modelSelect = document.getElementById("briefModel");
  const nameInput = document.getElementById("briefName");

  function openModal(presetModel) {
    if (!modalBackdrop) return;
    if (presetModel && modelSelect) {
      modelSelect.value = presetModel;
    }
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (mobileMenu) {
      mobileMenu.classList.remove("open");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    }
    setTimeout(() => nameInput && nameInput.focus(), 80);
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-brief]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(btn.dataset.model || "");
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });

  function collectBrief() {
    const name = (document.getElementById("briefName")?.value || "").trim();
    const business = (document.getElementById("briefBusiness")?.value || "").trim();
    const model = document.getElementById("briefModel")?.value || "Custom App Bisnis";
    const problem = (document.getElementById("briefProblem")?.value || "").trim();
    const platforms = Array.from(
      document.querySelectorAll("input[name='platform']:checked")
    ).map((i) => i.value);

    if (!name) {
      showToast("Mohon isi nama Anda terlebih dahulu.");
      document.getElementById("briefName")?.focus();
      return null;
    }
    if (!problem) {
      showToast("Ceritakan singkat masalah atau aplikasi yang dibutuhkan.");
      document.getElementById("briefProblem")?.focus();
      return null;
    }

    const platformText = platforms.length ? platforms.join(", ") : "Belum ditentukan";
    const bizLine = business ? ` (${business})` : "";
    const text =
      `Halo One Core Solution,\n\n` +
      `Nama: ${name}${bizLine}\n` +
      `Platform: ${platformText}\n` +
      `Model: ${model}\n` +
      `Kebutuhan / Kendala:\n${problem}\n\n` +
      `Dikirim dari ${SITE_CONFIG.domain}`;

    return { name, business, model, platformText, problem, text };
  }

  document.getElementById("sendWaBtn")?.addEventListener("click", () => {
    const data = collectBrief();
    if (!data) return;
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(data.text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  document.getElementById("sendEmailBtn")?.addEventListener("click", () => {
    const data = collectBrief();
    if (!data) return;
    const subject = `Diskusi Proyek ${data.platformText} — ${data.name}`;
    const url = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.text)}`;
    window.location.href = url;
  });

  document.getElementById("copyBriefBtn")?.addEventListener("click", async () => {
    const data = collectBrief();
    if (!data) return;
    try {
      await navigator.clipboard.writeText(data.text);
      showToast("Ringkasan brief tersalin ke clipboard.");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = data.text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Ringkasan brief tersalin.");
    }
  });
})();
