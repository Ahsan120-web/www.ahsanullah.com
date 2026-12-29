/* ==========================================================================
   AHSAN ULLAH — Portfolio Interactive Controller
   Domain: www.ahsanullah.com
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    portfolio: "ahsanullah_portfolio_v1",
    socials: "ahsanullah_socials_v1",
    profilePhoto: "ahsanullah_profile_photo_v1"
  };

  /**
   * Central configuration: edit social URLs or add a static form endpoint
   * (such as Formspree or Web3Forms) when deploying to www.ahsanullah.com.
   */
  const SITE_CONFIG = {
    name: "Ahsanullah",
    brandName: "AHSAN ULLAH",
    email: "biahsanullah5@gmail.com",
    domain: "ahsan120-web.github.io",
    formEndpoint: "",
    defaultSocials: [
      { id: "behance", label: "Behance", url: "https://www.behance.net/ahsanullah" },
      { id: "dribbble", label: "Dribbble", url: "https://dribbble.com/ahsanullah" },
      { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/ahsanullah" },
      { id: "instagram", label: "Instagram", url: "https://www.instagram.com/ahsanullah" },
      { id: "youtube", label: "YouTube", url: "https://www.youtube.com/@ahsanullah" },
      { id: "facebook", label: "Facebook", url: "https://www.facebook.com/ahsanullah" }
    ]
  };

  const DEFAULT_PORTFOLIO = [
    {
      id: "proj-1",
      category: "Logo Design",
      title: "Aurelia Luxury Monogram & Wordmark",
      client: "Aurelia Botanicals (UK)",
      description: "Bespoke geometric monogram and scalable brand mark crafted for packaging, wax seals, and international digital storefronts.",
      theme: "artboard-theme-gold",
      badge: "Identity System",
      image: ""
    },
    {
      id: "proj-2",
      category: "Branding",
      title: "Verve Capital Complete Brand Identity",
      client: "Verve Advisory (UAE)",
      description: "End-to-end visual identity guideline including typography hierarchy, color tokens, stationery, and investor deck templates.",
      theme: "artboard-theme-emerald",
      badge: "Brand Guidelines",
      image: ""
    },
    {
      id: "proj-3",
      category: "YouTube Thumbnails",
      title: "High-CTR Creator Thumbnail Pack",
      client: "FinTech Insights Channel",
      description: "Conversion-focused YouTube thumbnail compositions engineered for visual contrast, facial hierarchy, and 11.4% average CTR.",
      theme: "artboard-theme-crimson",
      badge: "11.4% Avg CTR",
      image: ""
    },
    {
      id: "proj-4",
      category: "Banner Design",
      title: "Multi-Device YouTube Channel Banner Suite",
      client: "Nordic Tech Lab",
      description: "Safe-zone calibrated YouTube channel art and social cover banners optimized seamlessly across TV, desktop, and mobile screens.",
      theme: "artboard-theme-cyan",
      badge: "Channel Art",
      image: ""
    },
    {
      id: "proj-5",
      category: "Social Media Design",
      title: "Product Launch Carousel & Ad Creative Set",
      client: "Kinetix Wearables (USA)",
      description: "Scroll-stopping Instagram carousels and paid Meta ad creatives built to boost engagement, saves, and direct ROAS.",
      theme: "artboard-theme-amber",
      badge: "Paid Social Ads",
      image: ""
    },
    {
      id: "proj-6",
      category: "Video Editing",
      title: "Short-Form Reels & Brand Promo Edit",
      client: "Pulse Studio Global",
      description: "Dynamic pacing, kinetic typography captions, sound design, and color grading tailored for YouTube Shorts, Reels, and TikTok.",
      theme: "artboard-theme-violet",
      badge: "Reels & Shorts",
      image: ""
    }
  ];

  /* ---------- Utilities ---------- */
  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      showToast("Storage limit reached — use smaller images or host files in assets/.");
      return false;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  function compressImageFile(file, maxWidth = 1200, quality = 0.86) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) {
        reject(new Error("Please choose a valid image file."));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image data."));
        img.onload = () => {
          const scale = Math.min(1, maxWidth / (img.width || maxWidth));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const outputType = file.type === "image/png" ? "image/png" : "image/jpeg";
          resolve(canvas.toDataURL(outputType, quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ---------- Official Logo Integrity Check (No Replacement Logo Generated) ---------- */
  function initOfficialLogoChecks() {
    const logos = document.querySelectorAll("img[data-official-logo]");
    logos.forEach((img) => {
      const missingNotice = img.parentElement && img.parentElement.querySelector(".brand-logo-missing");
      const handleMissing = () => {
        img.style.display = "none";
        if (missingNotice) missingNotice.classList.add("is-visible");
      };
      const handleLoaded = () => {
        if (img.naturalWidth > 0) {
          img.style.display = "block";
          if (missingNotice) missingNotice.classList.remove("is-visible");
        } else {
          handleMissing();
        }
      };

      img.addEventListener("error", handleMissing);
      img.addEventListener("load", handleLoaded);
      if (img.complete) {
        if (img.naturalWidth === 0) handleMissing();
        else handleLoaded();
      }
    });
  }

  /* ---------- Navigation & Scroll Spy ---------- */
  function initNavigation() {
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("navMenu");
    const links = document.querySelectorAll(".nav-links a");

    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      links.forEach((link) => {
        link.addEventListener("click", () => {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const sections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              links.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ---------- Hero Profile Photo Upload ---------- */
  function initProfilePhoto() {
    const imgEl = document.getElementById("profilePhotoImg");
    const placeholder = document.getElementById("profilePlaceholder");
    const trigger = document.getElementById("profileUploadBtn");
    const input = document.getElementById("profilePhotoInput");

    const applyPhoto = (src) => {
      if (!imgEl || !placeholder) return;
      if (src) {
        imgEl.src = src;
        imgEl.classList.add("has-photo");
        placeholder.classList.add("is-hidden");
      } else {
        imgEl.removeAttribute("src");
        imgEl.classList.remove("has-photo");
        placeholder.classList.remove("is-hidden");
      }
    };

    const saved = readStorage(STORAGE_KEYS.profilePhoto, "");
    if (saved) applyPhoto(saved);

    if (trigger && input) {
      trigger.addEventListener("click", () => input.click());
      input.addEventListener("change", async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, 900, 0.88);
          applyPhoto(dataUrl);
          writeStorage(STORAGE_KEYS.profilePhoto, dataUrl);
          showToast("Profile photo updated!");
        } catch (err) {
          showToast(err.message || "Could not load image.");
        }
        input.value = "";
      });
    }
  }

  /* ---------- Portfolio Gallery + Filter + Upload/Replace ---------- */
  let portfolioItems = readStorage(STORAGE_KEYS.portfolio, null);
  if (!Array.isArray(portfolioItems) || !portfolioItems.length) {
    portfolioItems = DEFAULT_PORTFOLIO.map((item) => ({ ...item }));
  }

  let activeCategory = "All";
  let isEditMode = false;

  function renderPortfolioCardMedia(item) {
    if (item.image) {
      return `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy">`;
    }
    return `
      <div class="artboard ${escapeHtml(item.theme || "artboard-theme-gold")}">
        <span class="artboard-tag">${escapeHtml(item.badge || item.category)}</span>
        <div class="artboard-center">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.client || "International Client")}</span>
        </div>
        <span style="font-size:0.72rem; color: rgba(255,255,255,0.65);">Case Study Preview</span>
      </div>
    `;
  }

  function renderPortfolio() {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;

    grid.classList.toggle("edit-mode", isEditMode);
    const filtered =
      activeCategory === "All"
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === activeCategory);

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="glass-panel" style="grid-column: 1 / -1; text-align:center;">
          <p style="color: var(--text-secondary);">No items in <strong>${escapeHtml(activeCategory)}</strong> yet. Click "+ Add Work" to upload a project.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
      <article class="portfolio-card" data-id="${escapeHtml(item.id)}">
        <div class="portfolio-media">
          ${renderPortfolioCardMedia(item)}
          <div class="portfolio-overlay">
            <button type="button" class="btn btn-primary btn-sm" data-action="preview" data-id="${escapeHtml(item.id)}">
              View Project
            </button>
            <button type="button" class="btn btn-outline btn-sm studio-only" data-action="replace" data-id="${escapeHtml(item.id)}">
              Replace Image
            </button>
          </div>
        </div>
        <div class="portfolio-body">
          <span class="portfolio-cat">${escapeHtml(item.category)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  function openLightbox(itemId) {
    const item = portfolioItems.find((p) => p.id === itemId);
    const modal = document.getElementById("lightboxModal");
    if (!item || !modal) return;

    document.getElementById("lightboxCategory").textContent = `${item.category} · ${item.client || "Client Work"}`;
    document.getElementById("lightboxTitle").textContent = item.title;
    document.getElementById("lightboxDesc").textContent = item.description;
    document.getElementById("lightboxPreview").innerHTML = renderPortfolioCardMedia(item);

    const inquireBtn = document.getElementById("lightboxInquire");
    if (inquireBtn) {
      inquireBtn.onclick = () => {
        closeModal("lightboxModal");
        const subjectInput = document.getElementById("contactSubject");
        if (subjectInput) {
          subjectInput.value = `Inquiry: ${item.category} (${item.title})`;
        }
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      };
    }

    openModal("lightboxModal");
  }

  function initPortfolio() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const grid = document.getElementById("portfolioGrid");
    const replaceInput = document.getElementById("replaceImageInput");
    const toggleEditBtn = document.getElementById("togglePortfolioEdit");
    const addWorkBtn = document.getElementById("openAddWorkBtn");
    const resetBtn = document.getElementById("resetPortfolioBtn");
    const addForm = document.getElementById("addWorkForm");

    let targetReplaceId = null;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category || "All";
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderPortfolio();
      });
    });

    if (toggleEditBtn) {
      toggleEditBtn.addEventListener("click", () => {
        isEditMode = !isEditMode;
        toggleEditBtn.textContent = isEditMode ? "Done Editing" : "Replace Images";
        renderPortfolio();
        showToast(isEditMode ? "Click 'Replace Image' on any card." : "Edit mode closed.");
      });
    }

    if (grid) {
      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
        const id = btn.dataset.id;
        if (btn.dataset.action === "preview") {
          openLightbox(id);
        } else if (btn.dataset.action === "replace" && replaceInput) {
          targetReplaceId = id;
          replaceInput.click();
        }
      });
    }

    if (replaceInput) {
      replaceInput.addEventListener("change", async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file || !targetReplaceId) return;
        try {
          const dataUrl = await compressImageFile(file, 1200, 0.85);
          portfolioItems = portfolioItems.map((item) =>
            item.id === targetReplaceId ? { ...item, image: dataUrl } : item
          );
          writeStorage(STORAGE_KEYS.portfolio, portfolioItems);
          renderPortfolio();
          showToast("Portfolio image updated!");
        } catch (err) {
          showToast(err.message || "Failed to update image.");
        }
        replaceInput.value = "";
        targetReplaceId = null;
      });
    }

    if (addWorkBtn) {
      addWorkBtn.addEventListener("click", () => openModal("addWorkModal"));
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        portfolioItems = DEFAULT_PORTFOLIO.map((item) => ({ ...item }));
        window.localStorage.removeItem(STORAGE_KEYS.portfolio);
        renderPortfolio();
        showToast("Portfolio restored to default items.");
      });
    }

    if (addForm) {
      addForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = document.getElementById("workTitle").value.trim();
        const category = document.getElementById("workCategory").value;
        const client = document.getElementById("workClient").value.trim() || "Client Project";
        const description = document.getElementById("workDesc").value.trim();
        const fileInput = document.getElementById("workImageFile");
        const file = fileInput.files && fileInput.files[0];

        if (!title || !description) {
          showToast("Please fill in title and description.");
          return;
        }

        let imageUrl = "";
        if (file) {
          try {
            imageUrl = await compressImageFile(file, 1200, 0.85);
          } catch (err) {
            showToast(err.message || "Invalid image file.");
            return;
          }
        }

        const newItem = {
          id: `proj-${Date.now()}`,
          category,
          title,
          client,
          description,
          theme: "artboard-theme-gold",
          badge: category,
          image: imageUrl
        };

        portfolioItems.unshift(newItem);
        writeStorage(STORAGE_KEYS.portfolio, portfolioItems);
        renderPortfolio();
        addForm.reset();
        closeModal("addWorkModal");
        showToast("New portfolio project added!");
      });
    }

    renderPortfolio();
  }

  /* ---------- Social Links (Editable URLs synced across Contact & Footer) ---------- */
  let socialLinks = readStorage(STORAGE_KEYS.socials, null);
  if (!Array.isArray(socialLinks) || !socialLinks.length) {
    socialLinks = SITE_CONFIG.defaultSocials.map((s) => ({ ...s }));
  }

  function renderSocials() {
    const contactWrap = document.getElementById("contactSocialLinks");
    const footerWrap = document.getElementById("footerSocialLinks");

    const buildPills = (cls) =>
      socialLinks
        .filter((s) => s.url && s.url.trim() !== "")
        .map(
          (s) => `
          <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="${escapeHtml(s.label)} profile">
            <span>${escapeHtml(s.label)}</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M7 17L17 7M17 7H8M17 7V16" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        `
        )
        .join("");

    if (contactWrap) contactWrap.innerHTML = buildPills("social-pill");
    if (footerWrap) footerWrap.innerHTML = buildPills("footer-social-link");
  }

  function initSocialEditor() {
    const openBtn = document.getElementById("editSocialsBtn");
    const form = document.getElementById("editSocialsForm");
    const fieldsWrap = document.getElementById("socialFieldsContainer");

    if (openBtn && fieldsWrap) {
      openBtn.addEventListener("click", () => {
        fieldsWrap.innerHTML = socialLinks
          .map(
            (s) => `
          <div class="field">
            <label for="social-${escapeHtml(s.id)}">${escapeHtml(s.label)} URL</label>
            <input id="social-${escapeHtml(s.id)}" name="${escapeHtml(s.id)}" type="url" value="${escapeHtml(s.url)}" placeholder="https://...">
          </div>
        `
          )
          .join("");
        openModal("editSocialsModal");
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        socialLinks = socialLinks.map((s) => {
          const input = form.querySelector(`[name="${s.id}"]`);
          return { ...s, url: input ? input.value.trim() : s.url };
        });
        writeStorage(STORAGE_KEYS.socials, socialLinks);
        renderSocials();
        closeModal("editSocialsModal");
        showToast("Social links updated!");
      });
    }

    renderSocials();
  }

  /* ---------- Modals ---------- */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initModals() {
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.is-open").forEach((m) => closeModal(m.id));
      }
    });
  }

  /* ---------- Scroll Reveal & Animated Skill Bars ---------- */
  function initAnimations() {
    const reveals = document.querySelectorAll(".reveal");
    const skillFills = document.querySelectorAll(".skill-fill[data-level]");

    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-revealed"));
      skillFills.forEach((bar) => {
        bar.style.width = `${bar.dataset.level}%`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            bar.style.width = `${bar.dataset.level}%`;
            obs.unobserve(bar);
          }
        });
      },
      { threshold: 0.25 }
    );
    skillFills.forEach((bar) => skillObserver.observe(bar));
  }

  /* ---------- Contact Form & Copy Email ---------- */
  function initContact() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");
    const copyBtn = document.getElementById("copyEmailBtn");

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(SITE_CONFIG.email);
          showToast(`Copied ${SITE_CONFIG.email}`);
        } catch {
          showToast(`Email: ${SITE_CONFIG.email}`);
        }
      });
    }

    if (form && feedback) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        feedback.className = "form-feedback";
        if (!name || !email || !subject || !message) {
          feedback.textContent = "Please complete all fields before sending your message.";
          feedback.classList.add("is-visible", "error");
          return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          feedback.textContent = "Please enter a valid email address.";
          feedback.classList.add("is-visible", "error");
          return;
        }

        if (SITE_CONFIG.formEndpoint) {
          try {
            const res = await fetch(SITE_CONFIG.formEndpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({ name, email, subject, message })
            });
            if (!res.ok) throw new Error("Submission failed");
            feedback.textContent = "Thank you! Your message has been sent directly to Ahsanullah.";
            feedback.classList.add("is-visible", "success");
            form.reset();
            return;
          } catch {
            // Fall through to mailto composition
          }
        }

        const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
        const mailtoBody = encodeURIComponent(
          `Hello Ahsanullah,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

        feedback.innerHTML = `Message prepared for <strong>${escapeHtml(SITE_CONFIG.email)}</strong>. If your mail app does not open automatically, <a href="${mailtoHref}" style="text-decoration:underline; color: var(--gold-light);">click here to send</a>.`;
        feedback.classList.add("is-visible", "success");
        window.location.href = mailtoHref;
        form.reset();
      });
    }
  }

  /* ---------- Footer Year & Boot ---------- */
  function init() {
    if (new URLSearchParams(window.location.search).get("studio") === "1") {
      document.body.classList.add("studio-mode");
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initOfficialLogoChecks();
    initNavigation();
    initProfilePhoto();
    initPortfolio();
    initSocialEditor();
    initModals();
    initAnimations();
    initContact();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
