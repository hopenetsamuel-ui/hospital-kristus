// Main JavaScript for KRISTUS CLINIC CENTRE LIMITED

document.addEventListener('DOMContentLoaded', function () {
  console.log('KRISTUS CLINIC CENTRE LIMITED website initialized.');

  // ========================================================
  // 1. REMOVE FLOATING "MADE IN WEBFLOW" BADGE
  // ========================================================
  function killWebflowBadge() {
    const badges = document.querySelectorAll('.w-webflow-badge, a[href*="webflow.com?utm_campaign=brandjs"], a[class*="webflow-badge"]');
    badges.forEach(el => el.remove());
  }
  killWebflowBadge();
  setTimeout(killWebflowBadge, 200);
  setTimeout(killWebflowBadge, 1000);
  setInterval(killWebflowBadge, 2000);

  // ========================================================
  // 2. SAVEALIFE-STYLE NAVBAR: SCROLL & MOBILE DRAWER
  // ========================================================
  const siteNavbar = document.getElementById('siteNavbar');
  const navbarHamburger = document.getElementById('navbarHamburger');
  const navbarNav = document.getElementById('navbarNav');
  const navbarOverlay = document.getElementById('navbarOverlay');

  // Scroll effect (adds shadow/glassmorphism)
  window.addEventListener('scroll', function () {
    if (siteNavbar) {
      if (window.scrollY > 25) {
        siteNavbar.classList.add('scrolled');
      } else {
        siteNavbar.classList.remove('scrolled');
      }
    }
  });

  // Mobile Hamburger & Slide-in Drawer Toggle
  if (navbarHamburger && navbarNav) {
    function toggleMobileMenu() {
      navbarHamburger.classList.toggle('open');
      navbarNav.classList.toggle('open');
      if (navbarOverlay) {
        navbarOverlay.classList.toggle('active');
      }
      document.body.style.overflow = navbarNav.classList.contains('open') ? 'hidden' : '';
    }

    function closeMobileMenu() {
      navbarHamburger.classList.remove('open');
      navbarNav.classList.remove('open');
      if (navbarOverlay) {
        navbarOverlay.classList.remove('active');
      }
      document.body.style.overflow = '';
    }

    navbarHamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMobileMenu();
    });

    if (navbarOverlay) {
      navbarOverlay.addEventListener('click', closeMobileMenu);
    }

    // Close when clicking nav links
    navbarNav.querySelectorAll('.nav-link-item').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // ========================================================
  // 3. CAROUSEL SLIDER (3 Cards at a Time with 3 Navigation Dots)
  // ========================================================
  const track = document.getElementById('practiceCarouselTrack');
  const dots = document.querySelectorAll('#practiceCarouselDots .hk-dot');
  const prevBtn = document.getElementById('carouselPrevBtn');
  const nextBtn = document.getElementById('carouselNextBtn');
  const container = document.getElementById('practiceCarouselContainer');

  if (track && dots.length > 0) {
    let currentSlide = 0;
    const totalSlides = dots.length; // 3 slides

    function goToSlide(index) {
      if (index < 0) {
        currentSlide = totalSlides - 1;
      } else if (index >= totalSlides) {
        currentSlide = 0;
      } else {
        currentSlide = index;
      }

      // Each slide is 33.333333% of the 300% wide track
      const percentage = currentSlide * (100 / totalSlides);
      track.style.transform = `translateX(-${percentage}%)`;

      // Update 3 dots
      dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
          dot.classList.add('active');
          dot.setAttribute('aria-selected', 'true');
        } else {
          dot.classList.remove('active');
          dot.setAttribute('aria-selected', 'false');
        }
      });
    }

    // Dot click listeners
    dots.forEach((dot) => {
      dot.addEventListener('click', function (e) {
        e.preventDefault();
        const slideIndex = parseInt(this.getAttribute('data-slide'), 10);
        goToSlide(slideIndex);
      });
    });

    // Arrow button listeners
    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.preventDefault();
        goToSlide(currentSlide - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.preventDefault();
        goToSlide(currentSlide + 1);
      });
    }

    // Touch Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    if (container) {
      container.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      container.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
      }, { passive: true });

      function handleSwipe() {
        const threshold = 50;
        if (touchEndX < touchStartX - threshold) {
          goToSlide(currentSlide + 1); // Swipe left -> next
        } else if (touchEndX > touchStartX + threshold) {
          goToSlide(currentSlide - 1); // Swipe right -> prev
        }
      }

      // Auto-play interval
      let autoPlayTimer = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 7000);

      container.parentElement.addEventListener('mouseenter', () => {
        clearInterval(autoPlayTimer);
      });

      container.parentElement.addEventListener('mouseleave', () => {
        autoPlayTimer = setInterval(() => {
          goToSlide(currentSlide + 1);
        }, 7000);
      });
    }
  }

  // ========================================================
  // 4. Toast Notification Helper
  // ========================================================
  function showToast(message, isError = false) {
    let toast = document.getElementById('hk-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'hk-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <div style="font-size: 20px;">${isError ? '⚠️' : '✅'}</div>
      <div>
        <div style="font-weight: 700; margin-bottom: 2px;">${isError ? 'Notice' : 'Success!'}</div>
        <div style="font-size: 13px; opacity: 0.9;">${message}</div>
      </div>
    `;
    toast.style.backgroundColor = isError ? '#e63946' : '#12295F';
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }

  // ========================================================
  // 5. Form Handlers (Appointment & Contact)
  // ========================================================
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
      const originalText = submitBtn ? (submitBtn.value || submitBtn.innerText) : '';
      
      if (submitBtn) {
        if (submitBtn.tagName === 'INPUT') {
          submitBtn.value = 'Processing...';
        } else {
          submitBtn.innerText = 'Processing...';
        }
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        if (form.id.toLowerCase().includes('appointment') || (form.getAttribute('action') || '').toLowerCase().includes('appointment') || window.location.pathname.toLowerCase().includes('appointment')) {
          showToast('Thank you! Your appointment request at KRISTUS CLINIC CENTRE LIMITED has been received. Our team will confirm shortly by phone or WhatsApp.');
        } else {
          showToast('Thank you! Your message has been sent to KRISTUS CLINIC CENTRE LIMITED. Our team will contact you shortly.');
        }

        form.reset();
        if (submitBtn) {
          if (submitBtn.tagName === 'INPUT') {
            submitBtn.value = originalText;
          } else {
            submitBtn.innerText = originalText;
          }
          submitBtn.disabled = false;
        }

        const successBox = form.parentNode.querySelector('.w-form-done');
        if (successBox) {
          form.style.display = 'none';
          successBox.style.display = 'block';
        }
      }, 900);
    });
  });

  // ========================================================
  // 6. Query Param Pre-selection on Make Appointment page
  // ========================================================
  const urlParams = new URLSearchParams(window.location.search);
  const selectedService = urlParams.get('service');
  if (selectedService) {
    const serviceSelect = document.querySelector('select[name="service"], select[name="department"], #General-Checkup, #Practice-Areas, #Practice-areas');
    if (serviceSelect) {
      const normalized = selectedService.toLowerCase().replace(/-/g, ' ');
      for (let i = 0; i < serviceSelect.options.length; i++) {
        const optText = serviceSelect.options[i].text.toLowerCase();
        const optVal = serviceSelect.options[i].value.toLowerCase();
        if (optText.includes(normalized) || optVal.includes(normalized) ||
            optText.includes(selectedService.toLowerCase()) || optVal.includes(selectedService.toLowerCase())) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  // ========================================================
  // 7. Smooth Scroll for Anchor Links
  // ========================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#' && document.querySelector(targetId)) {
        e.preventDefault();
        document.querySelector(targetId).scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // ========================================================
  // 8. QUALITY CARE OUTCOMES INFINITE CAROUSEL WITH ANIMATED TITLES
  // ========================================================
  (function initOutcomesInfiniteCarousel() {
    const carousel = document.getElementById('outcomesCarousel');
    const viewport = document.getElementById('outcomesViewport');
    const track = document.getElementById('outcomesTrack');
    const prevBtn = document.getElementById('outcomesPrevBtn');
    const nextBtn = document.getElementById('outcomesNextBtn');
    const dots = document.querySelectorAll('#outcomesDots .outcomes-dot');
    if (!carousel || !track) return;

    const realSlides = Array.from(track.querySelectorAll('.outcome-slide'));
    const totalReal = realSlides.length;
    if (totalReal < 2) return;

    // Clone last and first slide for seamless infinite wrap
    const firstClone = realSlides[0].cloneNode(true);
    const lastClone = realSlides[totalReal - 1].cloneNode(true);
    firstClone.classList.remove('is-active');
    lastClone.classList.remove('is-active');
    firstClone.setAttribute('aria-hidden', 'true');
    lastClone.setAttribute('aria-hidden', 'true');
    track.insertBefore(lastClone, realSlides[0]);
    track.appendChild(firstClone);

    const allSlides = Array.from(track.querySelectorAll('.outcome-slide'));
    let pos = 1; // Starts at first real slide (index 1 in track because of leading clone)
    let isTransitioning = false;
    let transitionSafetyTimer = null;
    let autoTimer = null;

    function syncActiveStates(activePos) {
      allSlides.forEach((slide, i) => {
        if (i === activePos) slide.classList.add('is-active');
        else slide.classList.remove('is-active');
      });
      const logicalIdx = ((activePos - 1) % totalReal + totalReal) % totalReal;
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === logicalIdx);
        dot.setAttribute('aria-selected', i === logicalIdx ? 'true' : 'false');
      });
    }

    function applyTransform(instant) {
      if (instant) track.classList.add('is-snapping');
      else track.classList.remove('is-snapping');
      track.style.transform = `translate3d(-${pos * 100}%, 0, 0)`;
      if (instant) {
        void track.offsetHeight;
        track.classList.remove('is-snapping');
      }
    }

    function finishTransition() {
      if (transitionSafetyTimer) {
        clearTimeout(transitionSafetyTimer);
        transitionSafetyTimer = null;
      }
      isTransitioning = false;
      if (pos === 0) {
        pos = totalReal;
        syncActiveStates(pos);
        track.classList.add('is-snapping');
        track.style.transform = `translate3d(-${pos * 100}%, 0, 0)`;
        void track.offsetHeight;
        track.classList.remove('is-snapping');
      } else if (pos === totalReal + 1) {
        pos = 1;
        syncActiveStates(pos);
        track.classList.add('is-snapping');
        track.style.transform = `translate3d(-${pos * 100}%, 0, 0)`;
        void track.offsetHeight;
        track.classList.remove('is-snapping');
      }
    }

    function moveTo(nextPos) {
      if (isTransitioning || nextPos === pos) return;
      isTransitioning = true;
      pos = nextPos;
      applyTransform(false);
      syncActiveStates(pos);
      if (transitionSafetyTimer) clearTimeout(transitionSafetyTimer);
      transitionSafetyTimer = setTimeout(finishTransition, 750);
    }

    track.addEventListener('transitionend', (e) => {
      if (e.target !== track || e.propertyName !== 'transform') return;
      finishTransition();
    });

    function startAutoPlay() {
      stopAutoPlay();
      autoTimer = setInterval(() => {
        moveTo(pos + 1);
      }, 5000);
    }

    function stopAutoPlay() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        moveTo(pos - 1);
        startAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        moveTo(pos + 1);
        startAutoPlay();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = parseInt(dot.getAttribute('data-target'), 10);
        if (!Number.isNaN(target)) {
          moveTo(target + 1);
          startAutoPlay();
        }
      });
    });

    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);

    if (viewport) {
      let touchStartX = 0;
      viewport.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
      }, { passive: true });
      viewport.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (diff < -40) moveTo(pos + 1);
        else if (diff > 40) moveTo(pos - 1);
        startAutoPlay();
      }, { passive: true });
    }

    applyTransform(true);
    syncActiveStates(pos);
    startAutoPlay();
  })();

  // ========================================================
  // 9. URGENT CALL 24/7 COLLAPSIBLE ACCORDION (CLICK & TOUCH)
  // ========================================================
  (function initUrgentDropdownToggle() {
    const dropdown = document.querySelector('.urgent-call-dropdown');
    const header = document.querySelector('.urgent-dropdown-header');
    if (!dropdown || !header) return;

    // Set accessibility attributes
    header.setAttribute('role', 'button');
    header.setAttribute('aria-expanded', 'false');
    header.setAttribute('tabindex', '0');

    function toggleDropdown(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      const isOpen = dropdown.classList.toggle('is-open');
      header.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    header.addEventListener('click', toggleDropdown);

    // Keyboard support (Enter & Space)
    header.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleDropdown(e);
      }
    });

    // Close when clicking outside
    document.addEventListener('click', function(e) {
      if (!dropdown.contains(e.target) && dropdown.classList.contains('is-open')) {
        dropdown.classList.remove('is-open');
        header.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && dropdown.classList.contains('is-open')) {
        dropdown.classList.remove('is-open');
        header.setAttribute('aria-expanded', 'false');
      }
    });
  })();

  // ========================================================
  // 10. KRISTUS INSTAGRAM SOCIAL FEED CAROUSEL & POPUP MODAL
  // ========================================================
  (function initInstagramFeed() {
    const BEHOLD_FEED_URL = 'https://feeds.behold.so/rBr1KvC2Iyfv4CDSdoe9';
    const DEFAULT_IG_URL = 'https://www.instagram.com/uchehope6/';
    const DEFAULT_AVATAR = 'images/6aa26ed48fcc80bef87e7816_Icona1.png';

    const widget = document.getElementById('kristusIgWidget');
    const track = document.getElementById('igCarouselTrack');
    const prevBtn = document.getElementById('igPrevBtn');
    const nextBtn = document.getElementById('igNextBtn');
    const dotsWrap = document.getElementById('igPaginationDots');
    const popupModal = document.getElementById('igFeedPopupModal');
    const popupScroll = document.getElementById('igPopupScroll');
    const popupCloseBtn = document.getElementById('igPopupCloseBtn');
    const shareModal = document.getElementById('igShareModal');
    const shareCloseBtn = document.getElementById('igShareCloseBtn');
    const shareLinks = document.getElementById('igShareLinks');
    const copyInput = document.getElementById('igCopyInput');
    const copyBtn = document.getElementById('igCopyBtn');

    const liveAvatar = document.getElementById('igLiveAvatar');
    const liveAvatarLink = document.getElementById('igLiveAvatarLink');
    const liveHandle = document.getElementById('igLiveHandle');
    const liveBadgeText = document.getElementById('igLiveBadgeText');
    const liveSub = document.getElementById('igLiveSub');
    const liveFollowBtn = document.getElementById('igLiveFollowBtn');

    if (!widget || !track) return;

    let igProfileUrl = DEFAULT_IG_URL;
    let postsData = [{"handle":"kristuscliniccentre","avatar":DEFAULT_AVATAR,"verified":true,"date":"2 days ago","image":"images/kristus-about-building-banner.jpg","alt":"KRISTUS CLINIC CENTRE LIMITED building in Port Harcourt","badge":"carousel","captionShort":"Open 24 hours a day at #101 Elioparanwo Road, Off Ada-George Road, Port Harcourt. World-class multi-specialty care built around your family...","captionFull":["Welcome to KRISTUS CLINIC CENTRE LIMITED — proudly serving Port Harcourt and Rivers State 24 hours a day, Monday through Sunday.","From antenatal & safe delivery to diagnostics, surgery, and rapid medical support, our clinical teams are ready whenever you need us. Call 09164205483 or visit #101 Elioparanwo Road, Off Ada-George Road.","#KristusClinic #PortHarcourtHealthcare #RiversState #24HoursCare #MedicalExcellence"],"likes":124,"comments":12,"permalink":DEFAULT_IG_URL},{"handle":"kristuscliniccentre","avatar":DEFAULT_AVATAR,"verified":true,"date":"5 days ago","image":"images/kristus-clinic-reception-hero.jpg","alt":"KRISTUS CLINIC CENTRE LIMITED reception and waiting lounge","badge":"none","captionShort":"A calm, welcoming reception awaits you from the moment you step through our doors. Fast check-in, attentive nurses, and zero unnecessary delays...","captionFull":["Your healthcare journey should begin with warmth and peace of mind.","At our reception lounge in Port Harcourt, our front-desk coordinators ensure seamless triage, prompt specialist scheduling, and comfortable waiting areas for every patient.","#PatientCare #HospitalReception #KristusClinic #PortHarcourt"],"likes":89,"comments":7,"permalink":DEFAULT_IG_URL},{"handle":"kristuscliniccentre","avatar":DEFAULT_AVATAR,"verified":true,"date":"1 week ago","image":"images/kristus-about-ward.jpg","alt":"KRISTUS CLINIC CENTRE LIMITED maternity and inpatient ward","badge":"carousel","captionShort":"Dedicated maternity suites & inpatient recovery rooms designed for safety, hygiene, and peace of mind for mothers and newborns...","captionFull":["Every mother and newborn deserves attentive, safe, and dignified care.","Our maternity and inpatient wards combine spotless hygiene protocols, dedicated obstetric monitoring, and 24/7 bedside nursing support.","#MaternityCare #AntenatalNigeria #SafeDelivery #KristusClinic"],"likes":142,"comments":15,"permalink":DEFAULT_IG_URL},{"handle":"kristuscliniccentre","avatar":DEFAULT_AVATAR,"verified":true,"date":"2 weeks ago","image":"images/kristus-about-entrance.jpg","alt":"KRISTUS CLINIC CENTRE LIMITED reception entrance","badge":"none","captionShort":"Walk in anytime for urgent care, laboratory tests, ultrasound scans, or specialist consultations. Speak directly with a doctor on 09164205483...","captionFull":["Quality medical attention shouldn’t wait for office hours.","Our clinical doors are open 24/7 for laboratory diagnostics, ultrasound scans, surgical care, and doctor consultations. Reach our support desk anytime at 09164205483 or kristusclinic6@gmail.com.","#Open24Hours #PortHarcourtClinic #KristusClinic #HealthcareNigeria"],"likes":96,"comments":5,"permalink":DEFAULT_IG_URL},{"handle":"kristuscliniccentre","avatar":DEFAULT_AVATAR,"verified":true,"date":"November 18","image":"images/self-love-checkup-black-doctor-patient.jpg","alt":"Preventive wellness consultation with doctor at KRISTUS CLINIC CENTRE LIMITED","badge":"reel","captionShort":"Preventive wellness screenings help detect silent blood pressure, blood sugar, and cardiac risks early—before symptoms appear...","captionFull":["Taking charge of your health starts with routine check-ups and honest conversations with your physician.","Book an annual health check-up or specialist screening with our medical team today and protect your long-term well-being.","#PreventiveHealth #WellnessCheckup #HealthScreening #KristusClinic"],"likes":118,"comments":9,"permalink":DEFAULT_IG_URL},{"handle":"kristuscliniccentre","avatar":DEFAULT_AVATAR,"verified":true,"date":"November 10","image":"images/global-healthcare-partner-black-team.jpg","alt":"Specialist physicians at KRISTUS CLINIC CENTRE LIMITED","badge":"none","captionShort":"Multidisciplinary doctors, surgeons, and nursing specialists working together to deliver international clinical standards in Rivers State...","captionFull":["Behind every successful recovery is a dedicated clinical team.","Our physicians, surgeons, and nursing staff collaborate closely across specialties to provide accurate diagnostics and compassionate treatment.","#MedicalTeam #ClinicalExcellence #PortHarcourtDoctors #KristusClinic"],"likes":105,"comments":8,"permalink":DEFAULT_IG_URL}];
    let cards = Array.from(track.querySelectorAll('.ig-post-card'));
    let currentIndex = 0;

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function sanitizeUrl(url, fallback) {
      if (!url || typeof url !== 'string') return fallback || '';
      const trimmed = url.trim();
      if (/^https?:\/\//i.test(trimmed) || /^images\//i.test(trimmed)) return trimmed;
      return fallback || '';
    }

    function formatRelativeDate(isoStr) {
      if (!isoStr) return 'Recently';
      const date = new Date(isoStr);
      if (Number.isNaN(date.getTime())) return 'Recently';
      const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
      if (diffSec < 60) return 'Just now';
      const diffMin = Math.floor(diffSec / 60);
      if (diffMin < 60) return diffMin + 'm ago';
      const diffHr = Math.floor(diffMin / 60);
      if (diffHr < 24) return diffHr + 'h ago';
      const diffDays = Math.floor(diffHr / 24);
      if (diffDays === 1) return '1 day ago';
      if (diffDays < 7) return diffDays + ' days ago';
      if (diffDays < 14) return '1 week ago';
      if (diffDays < 30) return Math.floor(diffDays / 7) + ' weeks ago';
      return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    }

    function truncateCaption(text, maxLen) {
      const clean = String(text || '').replace(/\s+/g, ' ').trim();
      if (!clean) return 'View this post on Instagram.';
      if (clean.length <= maxLen) return clean;
      const cut = clean.slice(0, maxLen).replace(/\s+\S*$/, '');
      return (cut || clean.slice(0, maxLen)) + '...';
    }

    function isMobile() {
      return window.innerWidth <= 767;
    }

    function getPerSlide() {
      return isMobile() ? 1 : 2;
    }

    function getTotalSlides() {
      return Math.max(1, Math.ceil(cards.length / getPerSlide()));
    }

    function renderDots() {
      if (!dotsWrap) return;
      const total = getTotalSlides();
      dotsWrap.innerHTML = '';
      if (total <= 1) return;
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'kristus-ig-dot' + (i === currentIndex ? ' active' : '');
        dot.setAttribute('aria-label', 'Slide ' + (i + 1));
        dot.addEventListener('click', () => goToSlide(i));
        dotsWrap.appendChild(dot);
      }
    }

    function updateCarousel() {
      const total = getTotalSlides();
      if (currentIndex >= total) currentIndex = total - 1;
      if (currentIndex < 0) currentIndex = 0;

      const viewportWidth = track.parentElement.clientWidth;
      const gap = 20;
      const offset = currentIndex * (viewportWidth + gap);
      track.style.transform = 'translateX(-' + offset + 'px)';

      if (prevBtn) prevBtn.classList.toggle('is-disabled', currentIndex === 0);
      if (nextBtn) nextBtn.classList.toggle('is-disabled', currentIndex >= total - 1);

      if (dotsWrap) {
        Array.from(dotsWrap.children).forEach((dot, idx) => {
          dot.classList.toggle('active', idx === currentIndex);
        });
      }
    }

    function goToSlide(idx) {
      currentIndex = idx;
      updateCarousel();
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    // Touch swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (diff < -45) goToSlide(currentIndex + 1);
      else if (diff > 45) goToSlide(currentIndex - 1);
    }, { passive: true });

    window.addEventListener('resize', () => {
      renderDots();
      updateCarousel();
    });

    renderDots();
    updateCarousel();

    function formatHashtags(str) {
      return escapeHtml(str)
        .replace(/#(?![0-9]+\b)([A-Za-z0-9_]+)/g, '<a href="https://www.instagram.com/explore/tags/$1/" target="_blank" rel="noopener noreferrer" class="ig-hashtag">#$1</a>');
    }

    function renderBadgeSvg(badge) {
      if (badge === 'carousel') {
        return '<div class="ig-card-media-badge" title="Multiple photos"><svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><path d="M19 3H9a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/><path d="M5 7H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1H6a2 2 0 0 1-2-2V7z" opacity="0.85"/></svg></div>';
      }
      if (badge === 'reel') {
        return '<div class="ig-card-media-badge" title="Video"><svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg></div>';
      }
      return '';
    }

    function renderLiveCards(livePosts) {
      const igGradIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><linearGradient id="igGradLive" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#FECD68"/><stop offset="35%" stop-color="#EF4E49"/><stop offset="68%" stop-color="#C82F9C"/><stop offset="100%" stop-color="#525DCF"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="6" stroke="url(#igGradLive)" stroke-width="2.2"/><circle cx="12" cy="12" r="4.2" stroke="url(#igGradLive)" stroke-width="2.2"/><circle cx="17.5" cy="6.5" r="1.2" fill="url(#igGradLive)"/></svg>';

      track.innerHTML = livePosts.map((post, idx) => {
        const postHref = escapeHtml(post.permalink || igProfileUrl);
        const handleEsc = escapeHtml(post.handle);
        const avatarEsc = escapeHtml(post.avatar);
        const imgEsc = escapeHtml(post.image);
        const altEsc = escapeHtml(post.alt);
        const dateEsc = escapeHtml(post.date);
        const metricsHtml = (typeof post.likes === 'number' || typeof post.comments === 'number')
          ? '<div class="ig-card-metrics">' +
              (typeof post.likes === 'number'
                ? '<button type="button" class="ig-metric-btn" data-ig-open="' + idx + '" aria-label="Likes"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><span>' + post.likes + '</span></button>'
                : '') +
              (typeof post.comments === 'number'
                ? '<button type="button" class="ig-metric-btn" data-ig-open="' + idx + '" aria-label="Comments"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg><span>' + post.comments + '</span></button>'
                : '') +
            '</div>'
          : '<a href="' + postHref + '" target="_blank" rel="noopener noreferrer" class="ig-card-view-link">View on Instagram</a>';

        return '<article class="ig-post-card" data-ig-index="' + idx + '">' +
          '<div class="ig-card-header">' +
            '<div class="ig-card-author">' +
              '<a href="' + escapeHtml(igProfileUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="Visit @' + handleEsc + ' on Instagram"><img src="' + avatarEsc + '" alt="' + handleEsc + '" class="ig-card-avatar" loading="lazy"/></a>' +
              '<div class="ig-card-author-meta">' +
                '<div class="ig-card-handle-row">' +
                  '<a href="' + escapeHtml(igProfileUrl) + '" target="_blank" rel="noopener noreferrer" class="ig-card-handle">@' + handleEsc + '</a>' +
                '</div>' +
                '<div class="ig-card-date">' + dateEsc + '</div>' +
              '</div>' +
            '</div>' +
            '<a href="' + postHref + '" target="_blank" rel="noopener noreferrer" class="ig-card-source-icon" aria-label="View post on Instagram">' + igGradIcon + '</a>' +
          '</div>' +
          '<div class="ig-card-caption-wrap">' +
            '<p class="ig-card-caption">' + escapeHtml(post.captionShort) + '</p>' +
            '<button type="button" class="ig-read-more-btn" data-ig-open="' + idx + '">Read more</button>' +
          '</div>' +
          '<div class="ig-card-media" data-ig-open="' + idx + '">' +
            '<img src="' + imgEsc + '" alt="' + altEsc + '" loading="lazy" class="ig-card-img"/>' +
            renderBadgeSvg(post.badge) +
          '</div>' +
          '<div class="ig-card-footer">' +
            metricsHtml +
            '<button type="button" class="ig-share-btn" data-ig-share="' + idx + '">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>' +
              '<span>Share</span>' +
            '</button>' +
          '</div>' +
        '</article>';
      }).join('');

      postsData = livePosts;
      cards = Array.from(track.querySelectorAll('.ig-post-card'));
      currentIndex = 0;
      renderDots();
      updateCarousel();
    }

    function updateLiveHeader(data, liveCount) {
      const username = data && data.username ? String(data.username).trim() : '';
      const avatarUrl = data ? sanitizeUrl(data.profilePictureUrl, DEFAULT_AVATAR) : DEFAULT_AVATAR;
      const profileHref = username
        ? 'https://www.instagram.com/' + encodeURIComponent(username) + '/'
        : DEFAULT_IG_URL;

      igProfileUrl = profileHref;

      if (liveAvatar && avatarUrl) {
        liveAvatar.src = avatarUrl;
        liveAvatar.alt = (username || 'uchehope6') + ' profile picture';
      }
      if (liveAvatarLink) liveAvatarLink.href = profileHref;
      if (liveFollowBtn) liveFollowBtn.href = profileHref;
      if (liveHandle) {
        liveHandle.href = profileHref;
        liveHandle.textContent = '@' + (username || 'uchehope6');
      }
      if (liveBadgeText) {
        liveBadgeText.textContent = liveCount > 0 ? 'Live Feed' : 'Connected';
      }
      if (liveSub) {
        const followers = (data && typeof data.followersCount === 'number')
          ? data.followersCount + ' followers'
          : '';
        if (liveCount > 0) {
          liveSub.textContent = (followers ? followers + ' · ' : '') + liveCount + ' live Instagram ' + (liveCount === 1 ? 'post' : 'posts');
        } else if (username) {
          liveSub.textContent = (followers ? followers + ' · ' : '') + 'No Instagram posts on @' + username + ' yet — showing clinic highlights';
        } else {
          liveSub.textContent = 'Showing clinic highlights · Visit Instagram for latest updates';
        }
      }
    }

    function mapBeholdPosts(data) {
      if (!data || !Array.isArray(data.posts)) return [];
      const handle = data.username ? String(data.username).trim() : 'uchehope6';
      const avatar = sanitizeUrl(data.profilePictureUrl, DEFAULT_AVATAR);
      const profileFallback = 'https://www.instagram.com/' + encodeURIComponent(handle) + '/';

      return data.posts.map(p => {
        const mediaUrl = sanitizeUrl(p.mediaUrl);
        const sizes = p.sizes || {};
        const sizedUrl = sanitizeUrl(
          (sizes.large && sizes.large.mediaUrl) ||
          (sizes.medium && sizes.medium.mediaUrl) ||
          (sizes.full && sizes.full.mediaUrl) ||
          (sizes.small && sizes.small.mediaUrl)
        );
        const thumbUrl = sanitizeUrl(p.thumbnailUrl);
        const image = sizedUrl || thumbUrl || (p.mediaType !== 'VIDEO' ? mediaUrl : '') || DEFAULT_AVATAR;
        const captionRaw = (p.caption || p.prunedCaption || '').trim();
        const paragraphs = captionRaw
          ? captionRaw.split(/\n{2,}|\n/).map(s => s.trim()).filter(Boolean)
          : ['View this post on Instagram.'];

        return {
          handle: handle,
          avatar: avatar,
          verified: false,
          date: formatRelativeDate(p.timestamp),
          image: image,
          videoUrl: p.mediaType === 'VIDEO' ? mediaUrl : '',
          alt: truncateCaption(captionRaw || ('Instagram post by @' + handle), 90),
          badge: p.mediaType === 'CAROUSEL_ALBUM' ? 'carousel' : (p.mediaType === 'VIDEO' ? 'reel' : 'none'),
          captionShort: truncateCaption(captionRaw, 150),
          captionFull: paragraphs,
          likes: typeof p.likeCount === 'number' ? p.likeCount : null,
          comments: typeof p.commentsCount === 'number' ? p.commentsCount : null,
          permalink: sanitizeUrl(p.permalink, profileFallback)
        };
      });
    }

    fetch(BEHOLD_FEED_URL)
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(data => {
        const mapped = mapBeholdPosts(data);
        updateLiveHeader(data, mapped.length);
        if (mapped.length > 0) {
          renderLiveCards(mapped);
        }
      })
      .catch(() => {
        if (liveBadgeText) liveBadgeText.textContent = 'Clinic Highlights';
        if (liveSub) liveSub.textContent = 'Follow @uchehope6 on Instagram for latest updates';
      });

    function openShareModal(idx) {
      if (!shareModal) return;
      const post = postsData[idx];
      const shareUrl = (post && post.permalink) ? post.permalink : igProfileUrl;
      const shareText = encodeURIComponent((post ? post.captionShort : 'KRISTUS CLINIC CENTRE LIMITED') + ' ' + shareUrl);
      const encUrl = encodeURIComponent(shareUrl);

      if (copyInput) copyInput.value = shareUrl;
      if (copyBtn) copyBtn.textContent = 'Copy';

      if (shareLinks) {
        shareLinks.innerHTML =
          '<a class="ig-share-icon-link" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' + shareText + '" title="WhatsApp">WA</a>' +
          '<a class="ig-share-icon-link" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=' + encUrl + '" title="Facebook">f</a>' +
          '<a class="ig-share-icon-link" target="_blank" rel="noopener noreferrer" href="https://twitter.com/intent/tweet?text=' + shareText + '" title="X">X</a>' +
          '<a class="ig-share-icon-link" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url=' + encUrl + '" title="LinkedIn">in</a>' +
          '<a class="ig-share-icon-link" href="mailto:kristusclinic6@gmail.com?subject=KRISTUS%20CLINIC%20Update&body=' + shareText + '" title="Email">@</a>';
      }

      shareModal.classList.add('active');
    }

    function openPopup(startIdx) {
      if (!popupModal || !popupScroll || !postsData.length) return;
      const safeStart = Math.max(0, Math.min(startIdx, postsData.length - 1));
      const ordered = [...postsData.slice(safeStart), ...postsData.slice(0, safeStart)];
      popupScroll.innerHTML = ordered.map((post, i) => {
        const realIdx = (safeStart + i) % postsData.length;
        const paras = post.captionFull.map(p => '<p>' + formatHashtags(p) + '</p>').join('');
        const profileHref = escapeHtml(igProfileUrl);
        const postHref = escapeHtml(post.permalink || igProfileUrl);
        const mediaHtml = post.videoUrl
          ? '<video controls playsinline poster="' + escapeHtml(post.image) + '" src="' + escapeHtml(post.videoUrl) + '"></video>'
          : '<img src="' + escapeHtml(post.image) + '" alt="' + escapeHtml(post.alt) + '"/>';
        const metricsHtml = (typeof post.likes === 'number' || typeof post.comments === 'number')
          ? '<div class="ig-card-metrics">' +
              (typeof post.likes === 'number'
                ? '<span class="ig-metric-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><span>' + post.likes + '</span></span>'
                : '') +
              (typeof post.comments === 'number'
                ? '<span class="ig-metric-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg><span>' + post.comments + '</span></span>'
                : '') +
            '</div>'
          : '<a href="' + postHref + '" target="_blank" rel="noopener noreferrer" class="ig-card-view-link">View on Instagram</a>';

        return '<div class="ig-popup-post">' +
          '<div class="ig-popup-post-header">' +
            '<div class="ig-card-author">' +
              '<a href="' + profileHref + '" target="_blank" rel="noopener noreferrer"><img src="' + escapeHtml(post.avatar) + '" alt="' + escapeHtml(post.handle) + '" class="ig-card-avatar"/></a>' +
              '<div class="ig-card-author-meta">' +
                '<div class="ig-card-handle-row"><a href="' + profileHref + '" target="_blank" rel="noopener noreferrer" class="ig-card-handle">@' + escapeHtml(post.handle) + '</a></div>' +
                '<div class="ig-card-date">' + escapeHtml(post.date) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="ig-popup-header-right">' +
              '<a href="' + profileHref + '" target="_blank" rel="noopener noreferrer" class="ig-follow-pill">Follow</a>' +
              '<a href="' + postHref + '" target="_blank" rel="noopener noreferrer" class="ig-card-source-icon" aria-label="View on Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="6" stroke="#E1306C" stroke-width="2.2"/><circle cx="12" cy="12" r="4.2" stroke="#E1306C" stroke-width="2.2"/><circle cx="17.5" cy="6.5" r="1.2" fill="#E1306C"/></svg></a>' +
            '</div>' +
          '</div>' +
          '<div class="ig-popup-media">' + mediaHtml + '</div>' +
          '<div class="ig-popup-caption">' + paras + '</div>' +
          '<div class="ig-card-footer">' +
            metricsHtml +
            '<button type="button" class="ig-share-btn" data-ig-popup-share="' + realIdx + '">Share</button>' +
          '</div>' +
        '</div>';
      }).join('');

      popupScroll.querySelectorAll('[data-ig-popup-share]').forEach(btn => {
        btn.addEventListener('click', () => {
          openShareModal(parseInt(btn.getAttribute('data-ig-popup-share'), 10));
        });
      });

      popupModal.classList.add('active');
      popupModal.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    }

    function closePopup() {
      if (popupModal) popupModal.classList.remove('active');
      document.body.style.overflow = '';
    }

    track.addEventListener('click', function(e) {
      const shareBtn = e.target.closest('.ig-share-btn');
      if (shareBtn) {
        e.stopPropagation();
        const shareIdx = parseInt(shareBtn.getAttribute('data-ig-share'), 10);
        if (!Number.isNaN(shareIdx)) openShareModal(shareIdx);
        return;
      }
      if (e.target.closest('a')) return;
      const card = e.target.closest('.ig-post-card');
      if (!card) return;
      const cardIdx = parseInt(card.getAttribute('data-ig-index'), 10);
      if (!Number.isNaN(cardIdx)) openPopup(cardIdx);
    });

    if (popupCloseBtn) popupCloseBtn.addEventListener('click', closePopup);
    if (popupModal) {
      popupModal.addEventListener('click', e => {
        if (e.target === popupModal) closePopup();
      });
    }
    if (shareCloseBtn) shareCloseBtn.addEventListener('click', () => shareModal.classList.remove('active'));
    if (shareModal) {
      shareModal.addEventListener('click', e => {
        if (e.target === shareModal) shareModal.classList.remove('active');
      });
    }
    if (copyBtn && copyInput) {
      copyBtn.addEventListener('click', () => {
        copyInput.select();
        if (navigator.clipboard) navigator.clipboard.writeText(copyInput.value).catch(() => {});
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
      });
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (shareModal && shareModal.classList.contains('active')) shareModal.classList.remove('active');
        else if (popupModal && popupModal.classList.contains('active')) closePopup();
      }
    });
  })();

  // ========================================================
  // 12. ANIMATED METRIC COUNTERS (24/7 & 9+ DEPARTMENTS)
  // ========================================================
  (function initMetricCounters() {
    const counters = document.querySelectorAll('.hk-anim-counter');
    if (!counters.length) return;

    function animateCounter(el) {
      if (el.dataset.animated === 'true') return;
      el.dataset.animated = 'true';

      const type = el.getAttribute('data-counter-type') || 'target';
      const duration = type === '247' ? 1150 : 950;
      const startTime = performance.now();

      function tick(now) {
        const rawProgress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - rawProgress, 3);

        if (type === '247') {
          const hrs = Math.round(24 * eased);
          const days = Math.max(1, Math.round(7 * eased));
          el.textContent = rawProgress >= 1 ? '24/7' : `${hrs}/${days}`;
        } else {
          const target = parseInt(el.getAttribute('data-target') || '9', 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const val = Math.round(target * eased);
          el.textContent = `${val}${suffix}`;
        }

        if (rawProgress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.classList.add('is-counted');
        }
      }

      requestAnimationFrame(tick);
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });

      counters.forEach((el) => observer.observe(el));
    } else {
      counters.forEach((el) => animateCounter(el));
    }
  })();

});
