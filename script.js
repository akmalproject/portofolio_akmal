const PROJECTS = [
  {
    title: "Poster & Desain Grafis",
    category: "design",
    status: "Ready",
    previewType: "posters",
    previewLabel: "2 Karya · View-Only",
    viewOnly: true,
    tools: ["Canva", "PixelLab"],
    summary: "Poster kajian, publikasi acara, dan materi promosi dengan hierarki tipografi yang jelas.",
    context: "Kebutuhan publikasi kajian dan informasi kegiatan yang cepat dipindai di media sosial maupun cetak.",
    process: "Menyusun komposisi judul, kontras warna, serta ekspor ukuran siap pakai.",
    result: "Aset visual konsisten dan siap rilis.",
    items: [
      {
        label: "Poster Karya 1",
        embedUrl: "https://drive.google.com/file/d/1b7YG-ce9-XsNj2wPrPblziEXOlhhX6pd/preview",
        thumbUrl: "https://drive.google.com/thumbnail?id=1b7YG-ce9-XsNj2wPrPblziEXOlhhX6pd&sz=w600",
        openUrl: "https://drive.google.com/file/d/1b7YG-ce9-XsNj2wPrPblziEXOlhhX6pd/view?usp=drive_link"
      },
      {
        label: "Poster Karya 2",
        embedUrl: "https://drive.google.com/file/d/1XMv5cK1KJyQUcKesDSvO-yg-5XmFc_7J/preview",
        thumbUrl: "https://drive.google.com/thumbnail?id=1XMv5cK1KJyQUcKesDSvO-yg-5XmFc_7J&sz=w600",
        openUrl: "https://drive.google.com/file/d/1XMv5cK1KJyQUcKesDSvO-yg-5XmFc_7J/view?usp=drive_link"
      }
    ]
  },
  {
    title: "Kalender, Buku Album & Sertifikat",
    category: "design",
    status: "Ready",
    previewType: "editorial",
    previewLabel: "2 Folder · View-Only",
    viewOnly: true,
    thumbLeft: "preview-album.jpg",
    thumbRight: "preview-sertifikat.jpg",
    tools: ["Canva", "Lightroom"],
    summary: "Tata letak kalender, buku album kenangan, dan sertifikat institusi dengan alur revisi terukur.",
    context: "Produksi cetak yang melibatkan banyak materi foto, data peserta, serta pengecekan akhir.",
    process: "Mengatur grid multi-halaman, penyamaan tone foto, koordinasi materi, dan QC pra-cetak.",
    result: "Dokumen final rapi dan siap naik cetak.",
    items: [
      {
        label: "Koleksi Folder 1",
        embedUrl: "https://drive.google.com/embeddedfolderview?id=1zOeBRcPQl0d-D3ZlLLP2IuLyvURt_o5j#grid",
        openUrl: "https://drive.google.com/drive/folders/1zOeBRcPQl0d-D3ZlLLP2IuLyvURt_o5j?usp=drive_link"
      },
      {
        label: "Koleksi Folder 2",
        embedUrl: "https://drive.google.com/embeddedfolderview?id=1ja44TCQayAPsFiT3X3tKZK9tNEftvq0i#grid",
        openUrl: "https://drive.google.com/drive/folders/1ja44TCQayAPsFiT3X3tKZK9tNEftvq0i?usp=drive_link"
      }
    ]
  },
  {
    title: "Editing Video Kajian",
    category: "media",
    status: "Ready",
    previewType: "video-folder",
    previewLabel: "Galeri Video · View-Only",
    viewOnly: true,
    thumbImg: "preview-video-kajian.jpg",
    tools: ["CapCut"],
    summary: "Penyuntingan rekaman kajian menjadi klip ringkas dan arsip berdurasi penuh.",
    context: "Kebutuhan distribusi ulang materi kajian agar nyaman disimak di berbagai perangkat.",
    process: "Pemotongan pacing, perapian transisi, penyeimbangan audio, dan subtitle.",
    result: "Hasil tayang lebih terstruktur dan mudah dibagikan.",
    items: [
      {
        label: "Galeri Video Kajian",
        embedUrl: "https://drive.google.com/embeddedfolderview?id=11WpiGkuak9XQ3hB6ZjM-7aRcyUCvccLs#grid",
        openUrl: "https://drive.google.com/drive/folders/11WpiGkuak9XQ3hB6ZjM-7aRcyUCvccLs?usp=sharing"
      }
    ]
  },
  {
    title: "Video Profil Pondok",
    category: "media",
    status: "Ready",
    previewType: "video-single",
    previewLabel: "Video · View-Only",
    viewOnly: true,
    thumbImg: "preview-profil-pondok.jpg",
    tools: ["CapCut", "Videografi"],
    summary: "Produksi dan penyuntingan video profil pondok pesantren untuk memperkenalkan lingkungan, program, dan aktivitas santri.",
    context: "Media perkenalan resmi pondok pesantren yang informatif, hangat, dan representatif untuk calon santri serta wali.",
    process: "Pengambilan footage lingkungan & kegiatan santri, penyusunan alur cerita, color grading, serta penyuntingan audio-visual.",
    result: "Video profil siap tayang untuk publikasi media sosial dan sosialisasi pondok.",
    items: [
      {
        label: "Video Profil Pondok",
        embedUrl: "https://drive.google.com/file/d/1oNNv9Pv_0nYaR8yLhlXIeKnkEMMeH7mH/preview",
        openUrl: "https://drive.google.com/file/d/1oNNv9Pv_0nYaR8yLhlXIeKnkEMMeH7mH/view?usp=sharing"
      }
    ]
  },
  {
    title: "Kameramen Live Streaming Kajian",
    category: "media",
    status: "Experienced",
    previewType: "youtube-live",
    previewLabel: "YouTube Live",
    viewOnly: false,
    tools: ["Live Camera", "Lightroom"],
    summary: "Pengambilan gambar siaran langsung kajian serta dokumentasi foto pasca-acara.",
    context: "Siaran acara berdurasi panjang yang menuntut stabilitas framing dan ketepatan momen.",
    process: "Menjaga komposisi pembicara, antisipasi cahaya, serta color grading dokumentasi.",
    result: "Alur siaran terjaga dan arsip foto tertata.",
    thumbUrl: "https://i.ytimg.com/vi/HQlfdRpzZxU/hqdefault.jpg",
    items: [
      {
        label: "Tonton Live Kajian",
        embedUrl: "https://www.youtube.com/embed/HQlfdRpzZxU?rel=0",
        openUrl: "https://www.youtube.com/live/HQlfdRpzZxU?si=AcKhWPwjv-vnzm5n"
      }
    ]
  },
  {
    title: "Website Umroh",
    category: "web",
    status: "View-Only Preview",
    previewType: "web-readonly",
    previewLabel: "Full-Page · View-Only",
    viewOnly: true,
    readonlyWeb: true,
    urlDisplay: "akmal-project · preview-umroh",
    thumbImg: "preview-umroh.jpg",
    fullPageImg: "fullpage-umroh.jpg",
    tools: ["Figma", "VS Code"],
    summary: "Landing page paket keberangkatan umroh, itinerary, dan alur konsultasi jamaah (mode lihat saja).",
    context: "Eksplorasi struktur informasi perjalanan ibadah yang ringkas dan mudah dipahami.",
    process: "Wireframe di Figma lalu implementasi bertahap di VS Code hingga tahap pratinjau.",
    result: "Tampilan halaman penuh dapat dilihat & di-scroll dari atas sampai footer tanpa akses klik WhatsApp.",
    items: [
      {
        label: "Preview Halaman Penuh",
        fullPageImg: "fullpage-umroh.jpg",
        readonlyWeb: true
      }
    ]
  },
  {
    title: "Website Lomba Internal Sekolah",
    category: "web",
    status: "View-Only Preview",
    previewType: "web-readonly",
    previewLabel: "Full-Page · View-Only",
    viewOnly: true,
    readonlyWeb: true,
    urlDisplay: "akmal-project · preview-lomba",
    thumbImg: "preview-lomba.jpg",
    fullPageImg: "fullpage-lomba.jpg",
    tools: ["Figma", "VS Code"],
    summary: "Portal informasi cabang lomba, jadwal, dan alur pendaftaran peserta internal sekolah (mode lihat saja).",
    context: "Mempermudah panitia dan siswa mengakses aturan serta jadwal kegiatan musabaqah.",
    process: "Pemetaan alur navigasi, desain komponen halaman, dan penyusunan tampilan responsif.",
    result: "Portal lomba dapat dilihat halaman penuh dari atas sampai footer tanpa akses klik link/WhatsApp.",
    items: [
      {
        label: "Preview Halaman Penuh",
        fullPageImg: "fullpage-lomba.jpg",
        readonlyWeb: true
      }
    ]
  },
  {
    title: "Web Apk Absensi Kajian",
    category: "web",
    status: "WIP / Learning",
    previewType: "web-image",
    previewLabel: "Dashboard UI",
    viewOnly: false,
    urlDisplay: "kajian-ilmiyyah · absensi",
    imageSrc: "absensi-kajian.jpg",
    tools: ["Figma", "VS Code"],
    summary: "Aplikasi web pencatatan kehadiran peserta kajian, manajemen pertemuan, data guru, dan laporan.",
    context: "Kebutuhan pencatatan kehadiran PTK yang cepat dan terpantau saat sesi kajian berlangsung.",
    process: "Merancang dashboard ringkasan hadir/izin/sakit/alpa serta alur manajemen sesi kajian.",
    result: "Antarmuka dashboard aktif; pengembangan berlanjut pada ekspor laporan otomatis.",
    items: [
      {
        label: "Preview Dashboard Absensi",
        imageSrc: "absensi-kajian.jpg"
      }
    ]
  }
];

const SKILLS = [
  {
    name: "Canva",
    key: "canva",
    badge: "Core / Daily Use",
    badgeType: "core",
    desc: "Poster, kalender, buku album kenangan & sertifikat siap cetak",
    svg: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32.4 30.8C30.4 33.9 27 36.2 22.9 36.2C16.7 36.2 12.6 31.3 12.6 24.4C12.6 16.9 17.5 11.4 24.2 11.4C28.1 11.4 31.4 13.4 32.5 16.4C33 17.7 32.1 19 30.8 19.3C29.4 19.6 28.4 18.7 27.9 17.6C27.2 16 25.8 15.2 24.1 15.2C19.9 15.2 17.2 19 17.2 24.2C17.2 29.1 19.8 32.3 23.6 32.3C26.1 32.3 28.2 30.8 29.5 28.7C30.2 27.5 31.6 27.3 32.5 28C33.3 28.6 33.2 29.6 32.4 30.8Z" fill="#FFFFFF"/>
        <circle cx="33.5" cy="14" r="2.2" fill="#FEF08A"/>
      </svg>`
  },
  {
    name: "PixelLab",
    key: "pixellab",
    badge: "Core / Daily Use",
    badgeType: "core",
    desc: "Tipografi poster, badge & aset grafis cepat",
    svg: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 37V11H26.4C31.8 11 35.2 14.2 35.2 19.2C35.2 24.2 31.8 27.4 26.4 27.4H21.2V37H16ZM21.2 23H25.9C28.5 23 30 21.5 30 19.2C30 16.9 28.5 15.4 25.9 15.4H21.2V23Z" fill="none" stroke="#E0F2FE" stroke-width="2.4" stroke-linejoin="round"/>
      </svg>`
  },
  {
    name: "Lightroom",
    key: "lightroom",
    badge: "Core / Daily Use",
    badgeType: "core",
    desc: "Color grading dokumentasi foto & penyamaan tone album",
    svg: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="24" y="32" text-anchor="middle" fill="#38BDF8" font-family="Montserrat, sans-serif" font-weight="800" font-size="22" letter-spacing="-0.5">Lr</text>
      </svg>`
  },
  {
    name: "CapCut",
    key: "capcut",
    badge: "Core / Daily Use",
    badgeType: "core",
    desc: "Editing video kajian, pacing, audio & subtitle",
    svg: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 16.5L36 29.5C37.2 30.2 37.2 31.9 36 32.6L32 34.8C30.8 35.4 29.3 35.3 28.2 34.6L11 24.4" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 31.5L36 18.5C37.2 17.8 37.2 16.1 36 15.4L32 13.2C30.8 12.6 29.3 12.7 28.2 13.4L11 23.6" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
  },
  {
    name: "Figma",
    key: "figma",
    badge: "Growing / Prototype",
    badgeType: "growing",
    desc: "Wireframe & struktur layout web (umroh, lomba, absensi)",
    svg: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 10H24V20H18C15.2 20 13 17.8 13 15C13 12.2 15.2 10 18 10Z" fill="#F24E1E"/>
        <path d="M24 10H30C32.8 10 35 12.2 35 15C35 17.8 32.8 20 30 20H24V10Z" fill="#FF7262"/>
        <path d="M18 20H24V30H18C15.2 30 13 27.8 13 25C13 22.2 15.2 20 18 20Z" fill="#A259FF"/>
        <circle cx="29.5" cy="25" r="5" fill="#1ABCFE"/>
        <path d="M18 30H24V35C24 37.8 21.8 40 19 40C16.2 40 14 37.8 14 35C14 32.2 15.8 30 18 30Z" fill="#0ACF83"/>
      </svg>`
  },
  {
    name: "VS Code",
    key: "vscode",
    badge: "Growing / Prototype",
    badgeType: "growing",
    desc: "Implementasi bertahap landing page & prototipe web",
    svg: `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M33.8 9.2L18.2 23.8L12.6 19.4L9.5 21.2V26.8L12.6 28.6L18.2 24.2L33.8 38.8L38.8 36.2V11.8L33.8 9.2Z" fill="#29B6F6"/>
        <path d="M33.8 9.2L18.2 23.8L33.8 38.8V9.2Z" fill="#0288D1"/>
        <path d="M33.8 16.8L25.4 24L33.8 31.2V16.8Z" fill="#0A1B38"/>
      </svg>`
  }
];

const projectsGrid = document.getElementById("projectsGrid");
const skillsGrid = document.getElementById("skillsGrid");
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const fullWebModal = document.getElementById("fullWebModal");
const fullWebTitle = document.getElementById("fullWebTitle");
const fullWebImg = document.getElementById("fullWebImg");
const fullWebBody = document.getElementById("fullWebBody");
const profileModal = document.getElementById("profilePopupModal");
const profileShell = document.getElementById("profilePopupShell");
const igPickerModal = document.getElementById("igPickerModal");
const toast = document.getElementById("toast");
const navbar = document.getElementById("navbar");
const scrollUpDock = document.getElementById("scrollUpDock");

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderSkills() {
  skillsGrid.innerHTML = SKILLS.map((s, idx) => `
    <article class="skill-card glass-prism reveal-item" style="--reveal-delay:${idx * 55}ms">
      <div class="skill-card-head">
        <div class="skill-logo-3d logo-${s.key}" aria-hidden="true">${s.svg}</div>
        <span class="skill-pill pill-${s.badgeType}">${s.badge}</span>
      </div>
      <div class="skill-card-copy">
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </div>
    </article>
  `).join("");
}

function buildSemi3DPreview(p) {
  if (p.previewType === "posters") {
    const first = p.items[0];
    const second = p.items[1];
    return `
      <div class="poster-deck-3d">
        <div class="poster-sheet sheet-a">
          <img src="${first.thumbUrl}" alt="Preview Poster 1" loading="lazy"
            onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div class="poster-fallback" style="display:none">
            <span>POSTER 01</span>
            <strong>Desain Publikasi Kajian</strong>
          </div>
        </div>
        <div class="poster-sheet sheet-b">
          <img src="${second.thumbUrl}" alt="Preview Poster 2" loading="lazy"
            onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div class="poster-fallback" style="display:none">
            <span>POSTER 02</span>
            <strong>Desain Grafis &amp; Promo</strong>
          </div>
        </div>
      </div>
    `;
  }

  if (p.previewType === "editorial") {
    return `
      <div class="mockup-3d drive-dual-mock">
        <div class="browser-chrome">
          <span class="browser-dot d1"></span>
          <span class="browser-dot d2"></span>
          <span class="browser-dot d3"></span>
          <span class="browser-url">🔒 2 Koleksi Karya · Google Drive</span>
        </div>
        <div class="drive-dual-grid">
          <div class="drive-mini-pane">
            <span class="drive-pane-tag">Album &amp; Kalender</span>
            <img src="${p.thumbLeft}" alt="Preview Album & Kalender" class="drive-static-contain" loading="lazy" decoding="async" />
          </div>
          <div class="drive-mini-pane">
            <span class="drive-pane-tag">Sertifikat</span>
            <img src="${p.thumbRight}" alt="Preview Sertifikat" class="drive-static-contain" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    `;
  }

  if (p.previewType === "video-folder") {
    return `
      <div class="mockup-3d drive-video-mock">
        <div class="browser-chrome">
          <span class="browser-dot d1"></span>
          <span class="browser-dot d2"></span>
          <span class="browser-dot d3"></span>
          <span class="browser-url">▶ Galeri Video Kajian · Drive</span>
        </div>
        <div class="browser-viewport drive-viewport-live">
          <img src="${p.thumbImg}" alt="Preview ${p.title}" class="drive-static-contain" loading="lazy" decoding="async" />
          <div class="drive-video-badge-wrap" aria-hidden="true">
            <span class="play-prism-btn play-prism-sm">▶</span>
          </div>
        </div>
      </div>
    `;
  }

  if (p.previewType === "video-single") {
    return `
      <div class="mockup-3d">
        <img src="${p.thumbImg}" alt="Preview ${p.title}" class="yt-thumb-img" loading="lazy" decoding="async"
          onerror="this.style.display='none';" />
        <div class="yt-overlay">
          <span class="video-profile-badge">✦ VIDEO PROFIL</span>
          <span class="play-prism-btn">▶</span>
        </div>
      </div>
    `;
  }

  if (p.previewType === "youtube-live") {
    return `
      <div class="mockup-3d">
        <img src="${p.thumbUrl}" alt="Preview Live Streaming Kajian" class="yt-thumb-img" loading="lazy" decoding="async"
          onerror="this.style.display='none';" />
        <div class="yt-overlay">
          <span class="live-dot-badge">● LIVE REPLAY</span>
          <span class="play-prism-btn">▶</span>
        </div>
      </div>
    `;
  }

  if (p.previewType === "web-readonly") {
    return `
      <div class="mockup-3d browser-mock">
        <div class="browser-chrome">
          <span class="browser-dot d1"></span>
          <span class="browser-dot d2"></span>
          <span class="browser-dot d3"></span>
          <span class="browser-url">🔒 ${p.urlDisplay}</span>
        </div>
        <div class="browser-viewport">
          <img src="${p.thumbImg}" alt="Preview ${p.title}" class="local-preview-img" loading="lazy" decoding="async" />
        </div>
      </div>
    `;
  }

  // Local image dashboard (Web Apk Absensi Kajian)
  return `
    <div class="mockup-3d browser-mock">
      <div class="browser-chrome">
        <span class="browser-dot d1"></span>
        <span class="browser-dot d2"></span>
        <span class="browser-dot d3"></span>
        <span class="browser-url">${p.urlDisplay}</span>
      </div>
      <div class="browser-viewport">
        <img src="${p.imageSrc}" alt="Preview ${p.title}" class="local-preview-img" loading="lazy" />
      </div>
    </div>
  `;
}

function openProjectModal(item) {
  const firstItem = item.items[0];
  const hasMultiple = item.items.length > 1;

  const tabsHtml = hasMultiple
    ? `<div class="viewer-tabs">
        ${item.items
          .map(
            (sub, idx) =>
              `<button type="button" class="viewer-tab-btn ${idx === 0 ? "active" : ""}" data-sub-index="${idx}">${sub.label}</button>`
          )
          .join("")}
      </div>`
    : "";

  const isReadonlyWeb = Boolean(firstItem.readonlyWeb || item.readonlyWeb);

  const viewerContentHtml = firstItem.imageSrc
    ? `<img id="modalViewerImg" src="${firstItem.imageSrc}" alt="${item.title}" />`
    : isReadonlyWeb
      ? `<div class="readonly-web-scroller">
          <img class="readonly-web-img" src="${firstItem.fullPageImg}" alt="${item.title} (Halaman Penuh View-Only)" draggable="false" />
        </div>
        <span class="readonly-floating-hint">🔒 Scroll untuk lihat · Klik &amp; WhatsApp Dinonaktifkan</span>`
      : `<iframe id="modalViewerFrame" src="${firstItem.embedUrl}" title="${item.title}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen loading="lazy"></iframe>`;

  const fullScreenBtnHtml = isReadonlyWeb
    ? `<button type="button" id="openFullWebBtn" class="btn btn-primary btn-sm">⛶ Lihat Halaman Penuh (View-Only)</button>`
    : "";

  const actionLinksHtml = item.items
    .filter((sub) => sub.openUrl)
    .map(
      (sub) =>
        `<a href="${sub.openUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Buka ${sub.label} ↗</a>`
    )
    .join("");

  const viewOnlyText = isReadonlyWeb
    ? "🔒 Mode Lihat Saja (Klik &amp; WhatsApp Dinonaktifkan)"
    : "🔒 Mode Lihat Saja (View-Only)";

  modalBody.innerHTML = `
    <div class="modal-meta-row">
      <small>${item.status} · ${item.tools.join(" · ")}</small>
      ${item.viewOnly ? `<span class="view-only-badge">${viewOnlyText}</span>` : ""}
    </div>
    <h3>${item.title}</h3>
    ${tabsHtml}
    <div class="viewer-frame-wrap ${isReadonlyWeb ? "is-readonly-web" : ""}">${viewerContentHtml}</div>
    <div class="modal-details-grid">
      <div class="modal-detail-box">
        <strong>Context</strong>
        <span>${item.context}</span>
      </div>
      <div class="modal-detail-box">
        <strong>Process</strong>
        <span>${item.process}</span>
      </div>
      <div class="modal-detail-box">
        <strong>Result</strong>
        <span>${item.result}</span>
      </div>
    </div>
    <div class="modal-links-row">
      ${fullScreenBtnHtml}
      ${actionLinksHtml}
      <button type="button" id="closeModalFooterBtn" class="btn btn-ghost btn-sm">Tutup Preview</button>
    </div>
  `;

  const openFullBtn = document.getElementById("openFullWebBtn");
  if (openFullBtn && firstItem.fullPageImg) {
    openFullBtn.addEventListener("click", () => {
      fullWebTitle.textContent = item.title;
      fullWebImg.src = firstItem.fullPageImg;
      fullWebImg.alt = `${item.title} — Preview Halaman Penuh View-Only`;
      fullWebBody.scrollTop = 0;
      fullWebModal.showModal();
    });
  }

  // Wire viewer switcher tabs (e.g., Poster 1/2 or Folder 1/2)
  modalBody.querySelectorAll(".viewer-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      modalBody.querySelectorAll(".viewer-tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const sub = item.items[Number(btn.dataset.subIndex)];
      const frame = document.getElementById("modalViewerFrame");
      if (frame && sub.embedUrl) {
        frame.src = sub.embedUrl;
      }
    });
  });

  const footerClose = document.getElementById("closeModalFooterBtn");
  if (footerClose) {
    footerClose.addEventListener("click", () => modal.close());
  }

  modal.showModal();
}

function renderProjects(filter = "all") {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const alreadyShown = document.documentElement.classList.contains("js-reveal-ready");
  projectsGrid.innerHTML = list.map((p, i) => `
    <article class="project-card glass-prism scroll-up-graphic-card reveal-item ${alreadyShown ? "is-shown" : ""}" data-index="${i}" style="--reveal-delay:${Math.min(i * 45, 180)}ms">
      <div class="project-stage-3d">
        <div class="project-stage-top">
          <span class="status-pill">${p.status}</span>
          <span class="preview-kind-pill">${p.previewLabel}</span>
        </div>
        <div class="stage-3d-viewport">
          ${buildSemi3DPreview(p)}
        </div>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="badges">
          ${p.tools.map((t) => `<span class="badge">${t}</span>`).join("")}
        </div>
        <div class="project-foot-row">
          <span class="view-link">Lihat Preview Karya →</span>
          ${p.viewOnly ? '<span class="view-only-tag">View-Only</span>' : ""}
        </div>
      </div>
    </article>
  `).join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const item = list[Number(card.dataset.index)];
      openProjectModal(item);
    });

    // Subtle dynamic 3D tilt on card hover
    card.addEventListener("mousemove", (e) => {
      if (window.innerWidth <= 860) return;
      const stage = card.querySelector(".mockup-3d");
      if (!stage) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stage.style.transform = `rotateX(${-y * 12}deg) rotateY(${x * 14}deg) translateY(-6px) scale(1.04)`;
    });

    card.addEventListener("mouseleave", () => {
      const stage = card.querySelector(".mockup-3d");
      if (stage) stage.style.transform = "";
    });
  });
}

// Filter Tabs
document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Case Study Modal close (and reset iframe playback when closing YouTube/Drive)
function closeProjectModal() {
  modal.close();
  modalBody.innerHTML = "";
}
document.getElementById("closeModal").addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
modal.addEventListener("cancel", () => {
  modalBody.innerHTML = "";
});

// Full-Screen View-Only Website Preview Modal close
document.getElementById("closeFullWebModal").addEventListener("click", () => fullWebModal.close());
fullWebModal.addEventListener("click", (e) => {
  if (e.target === fullWebModal) fullWebModal.close();
});

// Unified Instagram 2-Account Picker Pop-Up
document.querySelectorAll(".ig-picker-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!igPickerModal.open) {
      igPickerModal.showModal();
    }
  });
});

document.getElementById("closeIgPicker").addEventListener("click", () => igPickerModal.close());
igPickerModal.addEventListener("click", (e) => {
  if (e.target === igPickerModal) igPickerModal.close();
});
igPickerModal.querySelectorAll(".ig-account-card").forEach((link) => {
  link.addEventListener("click", () => igPickerModal.close());
});

// Transparent-Background Profile Pop-Up Modal
function openProfilePopup() {
  if (!profileModal.open) {
    profileModal.showModal();
  }
}

[
  "openProfilePopupBtn",
  "openProfileBtnNav",
  "openProfileFromAbout",
  "heroProfileTrigger",
  "aboutProfileTrigger"
].forEach((id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("click", openProfilePopup);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProfilePopup();
    }
  });
});

document.getElementById("closeProfilePopup").addEventListener("click", () => profileModal.close());
profileModal.addEventListener("click", (e) => {
  if (e.target === profileModal) profileModal.close();
});

// Interactive 3D tilt inside Profile Pop-Up Modal
profileModal.addEventListener("mousemove", (e) => {
  if (window.innerWidth <= 860) return;
  const rect = profileShell.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  profileShell.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
});

profileModal.addEventListener("mouseleave", () => {
  profileShell.style.transform = "none";
});

// Hero Cutout Subtle Interactive 3D Tilt
const heroStage = document.getElementById("heroProfileTrigger");
if (heroStage) {
  heroStage.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 860) return;
    const rect = heroStage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroStage.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 7}deg)`;
  });
  heroStage.addEventListener("mouseleave", () => {
    heroStage.style.transform = "";
  });
}

// Contact Form -> WhatsApp ready (without exposing raw phone number)
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const name = (formData.get("name") || "").toString().trim();
  const email = (formData.get("email") || "").toString().trim();
  const message = (formData.get("message") || "").toString().trim();
  const waText = encodeURIComponent(`Halo Akmal Project, saya ${name} (${email}).\n\n${message}`);
  window.open(`https://wa.me/628138995093?text=${waText}`, "_blank", "noopener");
  showToast("Mengarahkan pesan ke WhatsApp Akmal Project...");
  e.target.reset();
});

// Mobile Nav Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// =========================================================
// Scroll-Up Design Graphics Engine (rAF-Throttled, Zero Reflow)
// =========================================================
let lastScrollY = window.scrollY;
let scrollUpHideTimer = null;
let scrollTicking = false;
let isScrollingUpActive = false;

function handleScrollFrame() {
  scrollTicking = false;
  const currentY = window.scrollY;
  const delta = currentY - lastScrollY;

  navbar.classList.toggle("scrolled", currentY > 24);
  scrollUpDock.classList.toggle("visible", currentY > 240);

  if (delta < -6 && currentY > 110) {
    if (!isScrollingUpActive) {
      isScrollingUpActive = true;
      document.body.classList.add("scrolling-up");
    }
    clearTimeout(scrollUpHideTimer);
    scrollUpHideTimer = setTimeout(() => {
      isScrollingUpActive = false;
      document.body.classList.remove("scrolling-up");
    }, 2400);
  } else if (delta > 10 || currentY <= 60) {
    if (isScrollingUpActive) {
      isScrollingUpActive = false;
      document.body.classList.remove("scrolling-up");
    }
    clearTimeout(scrollUpHideTimer);
  }

  lastScrollY = currentY;
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(handleScrollFrame);
    }
  },
  { passive: true }
);

// Zero-layout-read active nav highlighting using IntersectionObserver
function initActiveNavObserver() {
  const navMap = new Map();
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const id = a.getAttribute("href").replace("#", "");
    navMap.set(id, a);
  });

  const sections = document.querySelectorAll("main section[id]");
  if (!("IntersectionObserver" in window) || !sections.length) return;

  const setActive = (id) => {
    navMap.forEach((link, key) => link.classList.toggle("active", key === id));
  };
  setActive("home");

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((sec) => navObserver.observe(sec));
}

scrollUpDock.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// =========================================================
// Gentle Scroll-Reveal (Per-Item Observer + Fast-Scroll Safety)
// =========================================================
function initSoftScrollReveal() {
  const sections = document.querySelectorAll(".reveal-section");
  if (!sections.length) return;

  const allItems = [];
  sections.forEach((sec) => {
    const items = sec.querySelectorAll(
      ".section-head, .design-chart-panel, .project-card, .skill-card, .about-photo-stage, .info-card, .org-box, .about-growth-note, .service-card, .quote-card, .cta-inner, .contact-item, .contact-form, .footer-inner"
    );
    items.forEach((el, idx) => {
      if (el.parentElement && el.parentElement.closest(".reveal-item")) return;
      el.classList.add("reveal-item");
      const maxDelay = window.innerWidth <= 860 ? 90 : 210;
      const step = window.innerWidth <= 860 ? 30 : 50;
      el.style.setProperty("--reveal-delay", `${Math.min((idx % 4) * step, maxDelay)}ms`);
      allItems.push(el);
    });
  });

  if (!("IntersectionObserver" in window)) {
    allItems.forEach((el) => el.classList.add("is-shown"));
    return;
  }

  document.documentElement.classList.add("js-reveal-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-shown");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0,
      rootMargin: "0px 0px 90px 0px"
    }
  );

  allItems.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 60) {
      el.classList.add("is-shown");
    } else {
      observer.observe(el);
    }
  });

  // Safety sweep after fast mobile flick-scrolls so no item ever stays invisible
  let sweepTimer = null;
  window.addEventListener(
    "scroll",
    () => {
      clearTimeout(sweepTimer);
      sweepTimer = setTimeout(() => {
        const limit = window.innerHeight + 120;
        document.querySelectorAll(".reveal-item:not(.is-shown)").forEach((el) => {
          if (el.getBoundingClientRect().top < limit) {
            el.classList.add("is-shown");
            observer.unobserve(el);
          }
        });
      }, 120);
    },
    { passive: true }
  );

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const id = anchor.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.querySelectorAll(".reveal-item").forEach((el) => {
          el.classList.add("is-shown");
          observer.unobserve(el);
        });
      }
    });
  });
}

renderSkills();
renderProjects();
initSoftScrollReveal();
initActiveNavObserver();
