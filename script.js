/* ==========================================================================
   Michael Adebayo — Portfolio Interactivity
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = "2348109800528";
  const EMAIL_ADDRESS = "adebayomichael3010@gmail.com";

  // 1. Sticky Header Scroll State
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 2. Mobile Navigation Drawer
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const closeDrawer = () => {
    mobileToggle.classList.remove("open");
    mobileDrawer.classList.remove("open");
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  };

  mobileToggle?.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileToggle.classList.toggle("open", isOpen);
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // 3. Scroll Reveal Observer (progressive enhancement: never hides jumped-to sections)
  const revealEls = document.querySelectorAll(".reveal");
  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealInView = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.05) {
        el.classList.remove("reveal-pending");
        el.classList.add("visible");
      }
    });
  };

  if ("IntersectionObserver" in window && !isReducedMotion) {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Only animate elements genuinely below the initial viewport
      if (rect.top > vh * 0.98) {
        el.classList.add("reveal-pending");
        observer.observe(el);
      } else {
        el.classList.add("visible");
      }
    });

    window.addEventListener("hashchange", () => setTimeout(revealInView, 120));
    window.addEventListener("scroll", revealInView, { passive: true });
    // Safety net: ensure nothing stays hidden after anchor jump/render
    setTimeout(() => {
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 200) {
          el.classList.remove("reveal-pending");
          el.classList.add("visible");
        }
      });
    }, 600);
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // 4. Filterable Work Grid
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      workCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
        if (match) {
          card.classList.remove("reveal-pending");
          card.classList.add("visible");
        }
      });
    });
  });

  // 5. Case Study Data & Modal (100% grounded in verified Upwork screenshots)
  const projects = {
    "real-estate": {
      badge: "Verified Outcome",
      timeline: "Real Estate · 30 Days",
      title: "Real Estate Lead Engine — 800+ Leads in 30 Days",
      summary:
        "Built and optimized an end-to-end GoHighLevel lead generation and follow-up system designed to capture inbound real estate inquiries and convert them into qualified sales conversations.",
      challenge:
        "The client needed a reliable, scalable way to capture high volumes of incoming property leads and ensure rapid, consistent follow-up without manual spreadsheets or missed opportunities.",
      deliverables: [
        "High-converting GoHighLevel lead capture funnels",
        "Structured CRM pipeline stages & opportunity tracking",
        "Automated instant SMS and email follow-up workflows",
        "Appointment scheduling and sales team notification triggers",
      ],
      tags: ["GoHighLevel", "Lead Capture Funnels", "CRM Pipelines", "SMS & Email Automation", "Real Estate"],
      route: "full-build",
    },
    followup: {
      badge: "5.0 ★ Upwork",
      timeline: "Dec 7 – Dec 11, 2026",
      title: "GoHighLevel Lead Follow-Up Automation",
      summary:
        "Designed and launched automated follow-up, reminder, and nurture sequences so every new inbound lead receives immediate engagement inside GoHighLevel.",
      challenge:
        "Incoming leads were slipping through the cracks due to delayed manual replies and lack of structured nurture follow-up sequences.",
      deliverables: [
        "Instant speed-to-lead automated response workflow",
        "Multi-step SMS & email reminder sequences",
        "Lead nurture logic inside GoHighLevel CRM",
        "Tested end-to-end triggers for zero missed leads",
      ],
      quote:
        "Michael came through like a game changer. No more leads falling through the cracks. Every new lead gets instant follow-up, reminders and nurture automatically. Highly recommend!",
      reviewer: "Habeebah · Verified Upwork Client (5.0 ★)",
      tags: ["HighLevel", "Email Automation", "Sales Funnel Implementation", "Nurture Workflows"],
      route: "ads-followup",
    },
    "meta-ads": {
      badge: "5.0 ★ Upwork",
      timeline: "Oct 23 – Dec 2, 2026 · $300 Fixed",
      title: "GoHighLevel + Meta Ads Lead-Generation Campaign",
      summary:
        "Launched a Facebook and Instagram lead-generation campaign directly connected to GoHighLevel CRM pipelines for seamless lead capture and automated follow-up.",
      challenge:
        "The client needed both paid social acquisition setup and CRM integration handled seamlessly so ad leads flowed directly into actionable follow-up workflows.",
      deliverables: [
        "Facebook & Instagram lead-generation campaign setup",
        "Direct Meta-to-GoHighLevel lead synchronization",
        "Automated intake tagging & pipeline entry",
        "Full testing and launch walkthrough support",
      ],
      quote:
        "Michael went above and beyond my expectations on this project! He was extremely knowledgeable, professional, and helpful throughout the entire process. His dedication and expertise made the experience exceptional.",
      reviewer: "Verified Upwork Client (5.0 ★)",
      tags: ["HighLevel", "Facebook Ads", "Instagram Ads", "Lead Generation", "Campaign Management"],
      route: "ads-followup",
    },
    a2p: {
      badge: "5.0 ★ + $850 Active Build",
      timeline: "Aug 2026 – Present",
      title: "A2P 10DLC Brand Registration & SMS Compliance",
      summary:
        "Managed US A2P 10DLC brand and campaign compliance along with Twilio SMS module integration inside GoHighLevel across multiple client engagements.",
      challenge:
        "Businesses using GoHighLevel SMS automation face carrier filtering and rejected registrations without properly aligned business info, opt-in language, and Twilio configuration.",
      deliverables: [
        "A2P 10DLC brand & campaign submission & optimization",
        "Twilio / LC Phone SMS module configuration",
        "Opt-in form, privacy policy & compliance alignment",
        "Ongoing carrier approval troubleshooting ($850 active build)",
      ],
      quote:
        "Do not let the experience listed on his profile fool you. He works harder and produces better than most people I have worked with who have twice the hours logged.",
      reviewer: "Verified Upwork Client (5.0 ★)",
      tags: ["A2P 10DLC", "Twilio", "SMS Compliance", "HighLevel", "LC Phone"],
      route: "a2p",
    },
    "crm-zoho": {
      badge: "In Progress · 109+ hrs",
      timeline: "Oct 22, 2026 – Present · $1,090+",
      title: "CRM Automation Specialist — GHL & Zoho",
      summary:
        "Long-term ongoing engagement managing CRM automation across GoHighLevel, Zoho CRM, and Zoho Creator to keep customer data, triggers, and sales workflows aligned.",
      challenge:
        "Operating multiple CRM and custom app platforms requires reliable automation rules and clean data mapping so teams never work from stale records.",
      deliverables: [
        "GoHighLevel CRM workflow design & maintenance",
        "Zoho CRM & Zoho Creator data integration",
        "Ongoing optimization across 109+ billed hours",
        "Proactive issue resolution & process refinement",
      ],
      tags: ["CRM Automation", "HighLevel", "Zoho CRM", "Zoho Creator", "Ongoing Ops"],
      route: "ongoing",
    },
    "financial-crm": {
      badge: "Portfolio System",
      timeline: "Upwork Portfolio Showcase",
      title: "Financial Leads & Sales Pipeline Management",
      summary:
        "Structured GoHighLevel sub-account featuring dedicated opportunity pipelines, lead qualification stages, smart lists, and automated advisor follow-up.",
      challenge:
        "Financial service teams handle sensitive lead lifecycles where organized stage tracking and timely reminders directly impact conversion rates.",
      deliverables: [
        "Custom opportunity pipeline & clear stage progression",
        "Contact segmentation via tags & smart lists",
        "Automated follow-up & appointment reminders",
        "Clean visual reporting view for sales managers",
      ],
      tags: ["GoHighLevel", "Sales Pipeline", "Opportunity Management", "CRM Architecture"],
      route: "full-build",
    },
    membership: {
      badge: "Portfolio System",
      timeline: "Upwork Portfolio Showcase",
      title: "Membership, Online Course & Community Setup",
      summary:
        "Built a complete GoHighLevel membership portal combining structured online course modules, offer access gating, and a branded community experience.",
      challenge:
        "Coaches and educators often juggle disconnected course tools and email apps. Consolidating inside GoHighLevel cuts software costs and streamlines onboarding.",
      deliverables: [
        "Branded GoHighLevel course & lesson structure",
        "Community space configuration & member access rules",
        "Automated welcome & login delivery workflows",
        "Mobile-ready student portal experience",
      ],
      tags: ["GoHighLevel", "Memberships", "Online Courses", "Communities", "Onboarding"],
      route: "full-build",
    },
    "staff-routing": {
      badge: "In Progress",
      timeline: "Oct 17, 2026 – Present",
      title: "Form Submissions & Staff Routing Automation",
      summary:
        "Troubleshooting and rebuilding broken form-submission pipelines and automated staff routing logic connecting Formstack and GoHighLevel.",
      challenge:
        "Broken submission handoffs were delaying lead assignment and causing internal staff notification gaps.",
      deliverables: [
        "Form submission diagnostics & mapping cleanup",
        "Automated rule-based staff routing in GoHighLevel",
        "Formstack-to-GHL workflow connection & testing",
        "Reliable internal team alerts upon new submissions",
      ],
      tags: ["HighLevel", "Formstack", "Automated Workflow", "Form Development", "Staff Routing"],
      route: "fix-system",
    },
    "subaccount-ops": {
      badge: "Completed · Upwork",
      timeline: "Upwork Completed Project",
      title: "GHL Campaigns, Workflows & Sub-Account Management",
      summary:
        "Delivered hands-on GoHighLevel sub-account management covering campaign execution, workflow builds, contact organization, and reliable day-to-day automation maintenance.",
      challenge:
        "Agencies and busy founders need a dependable GoHighLevel operator who keeps sub-accounts clean, campaigns running smoothly, and automations firing accurately.",
      deliverables: [
        "GoHighLevel sub-account configuration & upkeep",
        "Automated marketing campaign & workflow management",
        "Contact tagging, trigger QA & pipeline hygiene",
        "Responsive troubleshooting with 0–4 hr reply times",
      ],
      tags: ["GoHighLevel", "Campaigns", "Workflows", "Sub-Account Management", "Marketing Ops"],
      route: "ongoing",
    },
  };

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalBadge = document.getElementById("modalBadge");
  const modalTimeline = document.getElementById("modalTimeline");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalChallenge = document.getElementById("modalChallenge");
  const modalDeliverables = document.getElementById("modalDeliverables");
  const modalQuoteBox = document.getElementById("modalQuoteBox");
  const modalQuote = document.getElementById("modalQuote");
  const modalReviewer = document.getElementById("modalReviewer");
  const modalTags = document.getElementById("modalTags");
  const modalInquireBtn = document.getElementById("modalInquireBtn");

  let activeModalRoute = "full-build";

  const openModal = (key) => {
    const data = projects[key];
    if (!data) return;

    activeModalRoute = data.route || "full-build";
    modalBadge.textContent = data.badge;
    modalTimeline.textContent = data.timeline;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalChallenge.textContent = data.challenge;
    modalDeliverables.innerHTML = data.deliverables.map((d) => `<li>${d}</li>`).join("");
    modalTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");

    if (data.quote) {
      modalQuote.textContent = `"${data.quote}"`;
      modalReviewer.textContent = data.reviewer;
      modalQuoteBox.hidden = false;
    } else {
      modalQuoteBox.hidden = true;
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-project]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      openModal(el.dataset.project);
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // 6. Interactive Buyer Routing Contact Builder
  const intentButtons = document.querySelectorAll(".intent-option");
  const buyerName = document.getElementById("buyerName");
  const buyerCompany = document.getElementById("buyerCompany");
  const buyerBrief = document.getElementById("buyerBrief");
  const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");
  const sendEmailBtn = document.getElementById("sendEmailBtn");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const copyBtnText = document.getElementById("copyBtnText");

  let selectedLabel = "Full GoHighLevel build (funnels, CRM & workflows)";

  const buildMessage = () => {
    const name = buyerName.value.trim();
    const company = buyerCompany.value.trim();
    const brief = buyerBrief.value.trim();

    const lines = [
      `Hi Michael,`,
      ``,
      `I found your portfolio and would like to discuss: ${selectedLabel}.`,
    ];
    if (name) lines.push(`Name: ${name}`);
    if (company) lines.push(`Email / Company: ${company}`);
    if (brief) {
      lines.push(``, `Project Brief:`, brief);
    }
    lines.push(``, `Looking forward to hearing from you.`);
    return lines.join("\n");
  };

  const updateLinks = () => {
    const msg = buildMessage();
    const encodedMsg = encodeURIComponent(msg);
    const subject = encodeURIComponent(`Project Inquiry: ${selectedLabel}`);
    sendWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;
    sendEmailBtn.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${encodedMsg}`;
  };

  const selectIntent = (intentKey) => {
    intentButtons.forEach((btn) => {
      const isMatch = btn.dataset.intent === intentKey;
      btn.classList.toggle("active", isMatch);
      if (isMatch) selectedLabel = btn.dataset.label;
    });
    updateLinks();
  };

  intentButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectIntent(btn.dataset.intent));
  });

  [buyerName, buyerCompany, buyerBrief].forEach((input) => {
    input?.addEventListener("input", updateLinks);
  });

  // Pre-route from capability cards & modal
  document.querySelectorAll("[data-route]").forEach((link) => {
    link.addEventListener("click", () => selectIntent(link.dataset.route));
  });

  modalInquireBtn?.addEventListener("click", () => {
    selectIntent(activeModalRoute);
    closeModal();
  });

  copyBriefBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      copyBtnText.textContent = "Copied ✓";
      setTimeout(() => (copyBtnText.textContent = "Copy Brief"), 2200);
    } catch {
      copyBtnText.textContent = "Press Ctrl+C";
      setTimeout(() => (copyBtnText.textContent = "Copy Brief"), 2200);
    }
  });

  updateLinks();
})();
