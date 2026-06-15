/* ==========================================
   Lumina Resort & Bistro - Interactive Script
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. Sticky Navigation & Header Transitions
     ========================================== */
  const header = document.getElementById('mainHeader');
  const scrollThreshold = 50;

  const checkScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Run once in case user refreshes partway down


  /* ==========================================
     2. Hamburger Menu (Mobile View Toggle)
     ========================================== */
  const hamburger = document.getElementById('hamburgerMenu');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when links are clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }


  /* ==========================================
     3. Light/Dark Theme Toggle
     ========================================== */
  const themeToggle = document.getElementById('themeToggle');
  
  if (themeToggle) {
    const icon = themeToggle.querySelector('i');
    
    // Check local storage for preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-theme');
      if (icon) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      }
    }

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      const isDark = document.body.classList.contains('dark-theme');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');

      if (icon) {
        if (isDark) {
          icon.classList.remove('fa-moon');
          icon.classList.add('fa-sun');
        } else {
          icon.classList.remove('fa-sun');
          icon.classList.add('fa-moon');
        }
      }
    });
  }


  /* ==========================================
     4. Home Page Hero Slider (Autoplay + Controls)
     ========================================== */
  const slides = document.querySelectorAll('.hero-slider-section .slide');
  const prevSlideBtn = document.getElementById('prevSlide');
  const nextSlideBtn = document.getElementById('nextSlide');
  let currentSlide = 0;
  let slideInterval;

  if (slides.length > 0) {
    const showSlide = (index) => {
      slides.forEach(slide => slide.classList.remove('active'));
      
      currentSlide = (index + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
      showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
      showSlide(currentSlide - 1);
    };

    const startSlideShow = () => {
      slideInterval = setInterval(nextSlide, 6000); // Change image every 6 seconds
    };

    const stopSlideShow = () => {
      clearInterval(slideInterval);
    };

    if (prevSlideBtn && nextSlideBtn) {
      nextSlideBtn.addEventListener('click', () => {
        stopSlideShow();
        nextSlide();
        startSlideShow();
      });

      prevSlideBtn.addEventListener('click', () => {
        stopSlideShow();
        prevSlide();
        startSlideShow();
      });
    }

    startSlideShow();
  }


  /* ==========================================
     5. Home Page Testimonials Carousel
     ========================================== */
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('testimonialDots');
  let currentTestimonial = 0;

  if (testimonialSlides.length > 0) {
    // Generate navigation dots dynamically if container exists
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      testimonialSlides.forEach((_, idx) => {
        const dot = document.createElement('span');
        dot.className = `testimonial-dot ${idx === 0 ? 'active' : ''}`;
        dot.setAttribute('data-index', idx);
        dotsContainer.appendChild(dot);
      });
    }

    const showTestimonial = (index) => {
      const dots = document.querySelectorAll('.testimonial-dot');
      testimonialSlides.forEach(slide => {
        slide.className = 'testimonial-slide';
      });
      dots.forEach(dot => dot.classList.remove('active'));

      currentTestimonial = (index + testimonialSlides.length) % testimonialSlides.length;
      
      testimonialSlides[currentTestimonial].classList.add('active');
      if (dots[currentTestimonial]) {
        dots[currentTestimonial].classList.add('active');
      }
    };

    // Attach click listeners to dots
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('testimonial-dot')) {
        const index = parseInt(e.target.getAttribute('data-index'));
        showTestimonial(index);
      }
    });

    // Auto rotate testimonials
    setInterval(() => {
      showTestimonial(currentTestimonial + 1);
    }, 8000);
  }


  /* ==========================================
     6. FAQ Accordion panel toggle
     ========================================== */
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const faqItem = header.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Collapse all FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-body').style.maxHeight = null;
      });

      // Toggle clicked item
      if (!isActive) {
        faqItem.classList.add('active');
        const faqBody = faqItem.querySelector('.faq-body');
        faqBody.style.maxHeight = faqBody.scrollHeight + 'px';
      }
    });
  });


  /* ==========================================
     7. Live Filtering for Restaurant Menu & Gallery
     ========================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-item-card');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active filter button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      // Filter restaurant menu cards
      if (menuCards.length > 0) {
        menuCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'flex';
            setTimeout(() => card.style.opacity = '1', 50);
          } else {
            card.style.opacity = '0';
            card.style.display = 'none';
          }
        });
      }

      // Filter gallery images
      if (galleryItems.length > 0) {
        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            item.style.display = 'block';
            setTimeout(() => item.style.opacity = '1', 50);
          } else {
            item.style.opacity = '0';
            item.style.display = 'none';
          }
        });
      }
    });
  });


  /* ==========================================
     8. Gallery Lightbox Immersive System
     ========================================== */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightboxBtn = document.getElementById('closeLightbox');
  const prevLightboxBtn = document.getElementById('lightboxPrev');
  const nextLightboxBtn = document.getElementById('lightboxNext');
  
  let activeGalleryItems = [];
  let currentLightboxIndex = 0;

  if (galleryItems.length > 0 && lightboxModal) {
    
    const updateActiveItemsList = () => {
      // Get only currently visible items in the grid (respected filtered view)
      activeGalleryItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
    };

    const openLightbox = (index) => {
      updateActiveItemsList();
      currentLightboxIndex = index;
      
      const item = activeGalleryItems[currentLightboxIndex];
      const imgSrc = item.getAttribute('data-src');
      const imgCaption = item.getAttribute('data-caption');

      lightboxImg.src = imgSrc;
      lightboxCaption.textContent = imgCaption;

      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop page scrolling
    };

    const closeLightbox = () => {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = null; // Re-enable scroll
    };

    const navigateLightbox = (direction) => {
      updateActiveItemsList();
      if (activeGalleryItems.length === 0) return;
      
      currentLightboxIndex = (currentLightboxIndex + direction + activeGalleryItems.length) % activeGalleryItems.length;
      
      const item = activeGalleryItems[currentLightboxIndex];
      const imgSrc = item.getAttribute('data-src');
      const imgCaption = item.getAttribute('data-caption');

      lightboxImg.src = imgSrc;
      lightboxCaption.textContent = imgCaption;
    };

    // Attach click triggers to items
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        updateActiveItemsList();
        const index = activeGalleryItems.indexOf(item);
        if (index !== -1) {
          openLightbox(index);
        }
      });
    });

    if (closeLightboxBtn) {
      closeLightboxBtn.addEventListener('click', closeLightbox);
    }

    // Close on overlay click
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    if (prevLightboxBtn && nextLightboxBtn) {
      prevLightboxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(-1);
      });
      nextLightboxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(1);
      });
    }

    // Support keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lightboxModal.classList.contains('active')) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        navigateLightbox(1);
      }
    });
  }


  /* ==========================================
     9. Booking Request Modal Handlers
     ========================================== */
  const bookingModal = document.getElementById('bookingModal');
  const closeBookingBtn = document.getElementById('closeBookingModal');
  const openBookingBtnList = document.querySelectorAll('.open-booking-modal, #headerBookBtn');
  const bookingSelectElement = document.getElementById('bookRoom');

  if (bookingModal) {
    const openModal = (roomName = '') => {
      bookingModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      if (roomName && bookingSelectElement) {
        bookingSelectElement.value = roomName;
      }
    };

    const closeModal = () => {
      bookingModal.classList.remove('active');
      document.body.style.overflow = null;
    };

    openBookingBtnList.forEach(btn => {
      btn.addEventListener('click', () => {
        const preSelectedRoom = btn.getAttribute('data-room') || '';
        openModal(preSelectedRoom);
      });
    });

    if (closeBookingBtn) {
      closeBookingBtn.addEventListener('click', closeModal);
    }

    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) {
        closeModal();
      }
    });
  }


  /* ==========================================
     10. Toast Notification Manager
     ========================================== */
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');

  const showToast = (message, isError = false) => {
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    
    // Set icon and class
    const icon = toast.querySelector('i');
    if (isError) {
      toast.classList.add('error');
      if (icon) {
        icon.className = 'fa-solid fa-triangle-exclamation';
      }
    } else {
      toast.classList.remove('error');
      if (icon) {
        icon.className = 'fa-solid fa-circle-check';
      }
    }

    toast.classList.add('active');
    
    setTimeout(() => {
      toast.classList.remove('active');
    }, 4000);
  };


  /* ==========================================
     11. Form Validations & Mock Submissions
     ========================================== */
  const modalBookingForm = document.getElementById('modalBookingForm');
  const contactForm = document.getElementById('contactForm');
  const newsletterForm = document.getElementById('newsletterForm');

  if (modalBookingForm) {
    modalBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Perform date validation
      const arrivalDate = new Date(document.getElementById('bookArrival').value);
      const departureDate = new Date(document.getElementById('bookDeparture').value);

      if (arrivalDate >= departureDate) {
        showToast('Departure date must be after arrival date.', true);
        return;
      }

      // Mock success response
      showToast('Reservation request submitted successfully! We will contact you soon.');
      modalBookingForm.reset();
      
      if (bookingModal) {
        setTimeout(() => {
          bookingModal.classList.remove('active');
          document.body.style.overflow = null;
        }, 1200);
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Send mock success
      showToast('Thank you! Your message has been sent successfully.');
      contactForm.reset();
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Successfully subscribed to the Lumina newsletter!');
      newsletterForm.reset();
    });
  }


  /* ==========================================
     12. Intersection Observer Scroll Animations
     ========================================== */
  const animateItems = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window && animateItems.length > 0) {
    const animationObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px' // Trigger slightly before it comes fully into view
    });

    animateItems.forEach(item => {
      animationObserver.observe(item);
    });
  } else {
    // Fallback if IntersectionObserver is not supported: show all instantly
    animateItems.forEach(item => {
      item.classList.add('animated');
    });
  }
});
