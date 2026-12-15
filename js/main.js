/* Hare Krishna Jan Seva Trust — Phase 3 interactions */
(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const currentYear = $("#current-year");
  if (currentYear) currentYear.textContent = new Date().getFullYear();

  // Mobile navigation: keep the document scrollable while the menu is open.
  const menuToggle = $(".menu-toggle");
  const navigation = $(".primary-navigation");
  if (menuToggle && navigation) {
    const closeMenu = ({ restoreFocus = false } = {}) => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      navigation.classList.remove("is-open");
      if (restoreFocus) menuToggle.focus();
    };
    const openMenu = () => {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close navigation menu");
      navigation.classList.add("is-open");
    };
    menuToggle.addEventListener("click", () => menuToggle.getAttribute("aria-expanded") === "true" ? closeMenu() : openMenu());
    $$("a", navigation).forEach(link => link.addEventListener("click", () => closeMenu()));
    document.addEventListener("click", event => {
      if (menuToggle.getAttribute("aria-expanded") === "true" && !navigation.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") closeMenu({ restoreFocus: true });
    });
    window.addEventListener("resize", () => { if (window.matchMedia("(min-width: 901px)").matches) closeMenu(); });
  }

  // Accessible gallery lightbox with previous/next navigation and focus return.
  const lightbox = $(".lightbox");
  const galleryItems = $$(".gallery-item");
  if (lightbox && galleryItems.length) {
    const image = $("img", lightbox);
    const closeButton = $(".lightbox-close", lightbox);
    const previousButton = $(".lightbox-prev", lightbox);
    const nextButton = $(".lightbox-next", lightbox);
    const count = $(".lightbox-count", lightbox);
    let activeIndex = 0;
    let previousFocus = null;
    const showImage = index => {
      activeIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[activeIndex];
      const thumb = $("img", item);
      image.src = item.dataset.full || thumb.currentSrc || thumb.src;
      image.alt = thumb.alt;
      count.textContent = `${activeIndex + 1} / ${galleryItems.length}`;
    };
    const open = index => {
      previousFocus = document.activeElement;
      showImage(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      closeButton.focus();
    };
    const close = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      image.removeAttribute("src");
      previousFocus?.focus();
    };
    galleryItems.forEach((item, index) => item.addEventListener("click", () => open(index)));
    closeButton.addEventListener("click", close);
    previousButton.addEventListener("click", () => showImage(activeIndex - 1));
    nextButton.addEventListener("click", () => showImage(activeIndex + 1));
    lightbox.addEventListener("click", event => { if (event.target === lightbox) close(); });
    document.addEventListener("keydown", event => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showImage(activeIndex - 1);
      if (event.key === "ArrowRight") showImage(activeIndex + 1);
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton.focus();
      }
    });
  }

  // Donation choices preselect the matching enquiry; no payment is collected.
  const enquirySelect = $("#enquiry-type");
  $$('[data-enquiry-type]').forEach(link => link.addEventListener("click", () => {
    if (enquirySelect) enquirySelect.value = link.dataset.enquiryType;
  }));

  // Client-side form validation. Submission opens a prefilled email draft only.
  const contactForm = $("#contact-form");
  if (contactForm) {
    const fields = {
      name: { input: $("#contact-name"), error: $("#name-error"), message: "Please enter your name (at least 2 characters)." },
      email: { input: $("#contact-email"), error: $("#email-error"), message: "Please enter a valid email address." },
      type: { input: $("#enquiry-type"), error: $("#type-error"), message: "Please choose an enquiry type." },
      message: { input: $("#contact-message"), error: $("#message-error"), message: "Please enter a message of at least 10 characters." }
    };
    const validate = (key, show = true) => {
      const field = fields[key];
      const value = field.input.value.trim();
      let valid = field.input.checkValidity() && value.length > 0;
      if (key === "name") valid = value.length >= 2;
      if (key === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (key === "type") valid = value !== "";
      if (key === "message") valid = value.length >= 10;
      field.input.setAttribute("aria-invalid", String(!valid));
      field.error.textContent = !valid && show ? field.message : "";
      return valid;
    };
    Object.entries(fields).forEach(([key, field]) => {
      field.input.addEventListener("blur", () => validate(key));
      field.input.addEventListener("input", () => { if (field.input.getAttribute("aria-invalid") === "true") validate(key); });
      field.input.addEventListener("change", () => validate(key));
    });
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const valid = Object.keys(fields).map(key => validate(key)).every(Boolean);
      const status = $("#form-status");
      if (!valid) {
        status.textContent = "Please correct the highlighted fields before continuing.";
        Object.values(fields).find(field => field.input.getAttribute("aria-invalid") === "true")?.input.focus();
        return;
      }
      const data = new FormData(contactForm);
      const subject = `Jan Seva Trust enquiry — ${data.get("enquiryType")}`;
      const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nEnquiry: ${data.get("enquiryType")}\n\nMessage:\n${data.get("message")}`;
      status.textContent = "Your email app should open with the enquiry prepared. Review it and press Send to contact the Trust.";
      window.location.href = `mailto:harekrishnajansevatrust@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  // Native HTML5 video enhancement for any approved video element added later.
  // No video source is bundled or invented; native controls remain available.
  $$('video[data-seva-video]').forEach(video => {
    video.controls = true;
    video.preload = "metadata";
    video.addEventListener("play", () => {
      $$('video[data-seva-video]').forEach(other => { if (other !== video) other.pause(); });
    });
  });
})();
