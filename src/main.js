document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCustomCursor();
  initHeaderScroll();
  initMobileMenu();
  initScrollReveal();
  initStatsCounter();
  initBeforeAfterSlider();
  initPricingCalculator();
  initTrainerQuiz();
  initTrainerModals();
  initFormInterceptors();
});

/* 1. Loading Preloader Animation */
function initPreloader() {
  const overlay = document.querySelector('.loading-overlay');
  const bar = document.querySelector('.loading-bar');
  if (!overlay || !bar) return;
  
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 25) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        overlay.classList.add('hidden');
        // Trigger reveal of initial LCP content cleanly
        document.querySelectorAll('.hero-content .reveal').forEach(el => {
          el.classList.add('revealed');
        });
      }, 300);
    }
    bar.style.width = `${progress}%`;
  }, 60);
}

/* 2. Custom Sleek Cursor Glow Tracker with Hover Checks */
function initCustomCursor() {
  const glow = document.querySelector('.custom-cursor-glow');
  if (!glow) return;
  
  // Check if system supports precise pointer hover properties (No touch, desktop only)
  const hasHover = window.matchMedia('(hover: hover)').matches;
  if (!hasHover) {
    glow.style.display = 'none';
    return;
  }
  
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;
  
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Smooth lerp (linear interpolation) for premium, high-end motion
  function updateCursor() {
    const dx = mouseX - currentX;
    const dy = mouseY - currentY;
    
    currentX += dx * 0.08;
    currentY += dy * 0.08;
    
    document.documentElement.style.setProperty('--cursor-x', `${currentX}px`);
    document.documentElement.style.setProperty('--cursor-y', `${currentY}px`);
    
    requestAnimationFrame(updateCursor);
  }
  
  requestAnimationFrame(updateCursor);
}

/* 3. Header Scroll Shrinking */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* 4. Mobile Menu Drawer with Body Scroll Lock */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  if (!toggle || !nav) return;
  
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle.classList.toggle('active');
    nav.classList.toggle('active');
    
    // Lock document scroll when overlay drawer is open
    if (nav.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
  });
  
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('active') && !nav.contains(e.target) && !toggle.contains(e.target)) {
      toggle.classList.remove('active');
      nav.classList.remove('active');
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
  });
}

/* 5. Scroll Intersection Reveal Observer */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.02,
    rootMargin: '0px 0px -20px 0px'
  });
  
  reveals.forEach(el => observer.observe(el));
}

/* 6. Animated Statistics Counter Odometer */
function initStatsCounter() {
  const stats = document.querySelectorAll('.stat-number');
  if (stats.length === 0) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStat(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  
  stats.forEach(el => observer.observe(el));
  
  function animateStat(el) {
    const targetText = el.textContent.trim();
    const targetVal = parseInt(targetText.replace(/[^0-9]/g, ''), 10);
    if (isNaN(targetVal)) return;
    
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    const isPercent = targetText.includes('%');
    const isPlus = targetText.includes('+');
    
    function updateVal(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(easeProgress * targetVal);
      const formattedVal = currentVal.toLocaleString();
      
      el.textContent = `${formattedVal}${isPercent ? '%' : ''}${isPlus ? '+' : ''}`;
      
      if (progress < 1) {
        requestAnimationFrame(updateVal);
      } else {
        el.textContent = targetText;
      }
    }
    
    requestAnimationFrame(updateVal);
  }
}

/* 7. Before/After Interactive Slider Touch/Mouse Tracker */
function initBeforeAfterSlider() {
  const wrappers = document.querySelectorAll('.slider-wrapper');
  if (wrappers.length === 0) return;
  
  wrappers.forEach(wrapper => {
    let isDragging = false;
    
    function setSliderPos(xCoord) {
      const rect = wrapper.getBoundingClientRect();
      let pos = ((xCoord - rect.left) / rect.width) * 100;
      if (pos < 0) pos = 0;
      if (pos > 100) pos = 100;
      wrapper.style.setProperty('--slider-pos', `${pos}%`);
    }
    
    wrapper.addEventListener('mousedown', (e) => {
      isDragging = true;
      setSliderPos(e.clientX);
    });
    
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setSliderPos(e.clientX);
    });
    
    window.addEventListener('mouseup', () => {
      isDragging = false;
    });
    
    // Smooth Touch Support for flawless mobile usage
    wrapper.addEventListener('touchstart', (e) => {
      isDragging = true;
      setSliderPos(e.touches[0].clientX);
    }, { passive: true });
    
    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      setSliderPos(e.touches[0].clientX);
    }, { passive: true });
    
    window.addEventListener('touchend', () => {
      isDragging = false;
    });
  });
}

/* 8. Interactive Membership Pricing Calculator */
function initPricingCalculator() {
  const calc = document.querySelector('.calculator-box');
  if (!calc) return;
  
  const baseSelect = document.getElementById('calc-plan-select');
  const durationSlider = document.getElementById('calc-duration');
  const durationVal = document.getElementById('calc-duration-val');
  const resultPrice = document.getElementById('calc-price-result');
  const resultSaving = document.getElementById('calc-saving-result');
  const addonCards = document.querySelectorAll('.calc-addon-card');
  
  if (!baseSelect || !durationSlider || !resultPrice) return;
  
  const planRates = {
    starter: 49,
    pro: 99,
    elite: 149,
    vip: 299
  };
  
  function updateCalculator() {
    const selectedPlan = baseSelect.value;
    const months = parseInt(durationSlider.value, 10);
    durationVal.textContent = `${months} Month${months > 1 ? 's' : ''}`;
    
    let basePrice = planRates[selectedPlan];
    
    let discountMultiplier = 1.0;
    if (months >= 12) {
      discountMultiplier = 0.70; // 30% discount
    } else if (months >= 6) {
      discountMultiplier = 0.85; // 15% discount
    }
    
    let addonSum = 0;
    addonCards.forEach(card => {
      if (card.classList.contains('active')) {
        addonSum += parseFloat(card.getAttribute('data-price'));
      }
    });
    
    const baseMonthlySubtotal = basePrice * months;
    const discountedMonthlySubtotal = (basePrice * discountMultiplier) * months;
    const finalMonthlyPrice = (basePrice * discountMultiplier) + addonSum;
    const savingAmount = Math.max(0, Math.floor(baseMonthlySubtotal - discountedMonthlySubtotal));
    
    animatePriceChange(resultPrice, Math.floor(finalMonthlyPrice));
    
    if (resultSaving) {
      resultSaving.textContent = savingAmount > 0 ? `Saved $${savingAmount} on your loyalty term` : 'No discount applied';
    }
  }
  
  addonCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('active');
      updateCalculator();
    });
    // Keyboard accessibility trigger
    card.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        card.classList.toggle('active');
        updateCalculator();
      }
    });
  });
  
  baseSelect.addEventListener('change', updateCalculator);
  durationSlider.addEventListener('input', updateCalculator);
  
  function animatePriceChange(element, targetVal) {
    const currentVal = parseInt(element.textContent.replace(/[^0-9]/g, ''), 10) || 0;
    if (currentVal === targetVal) return;
    
    const duration = 500;
    const startTime = performance.now();
    
    function updateNum(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 2);
      const val = Math.floor(currentVal + (targetVal - currentVal) * ease);
      element.innerHTML = `$${val}<span>/month</span>`;
      
      if (progress < 1) {
        requestAnimationFrame(updateNum);
      } else {
        element.innerHTML = `$${targetVal}<span>/month</span>`;
      }
    }
    requestAnimationFrame(updateNum);
  }
  
  updateCalculator();
}

/* 9. Interactive Trainer Matching Quiz */
function initTrainerQuiz() {
  const container = document.querySelector('.quiz-container');
  if (!container) return;
  
  const steps = container.querySelectorAll('.quiz-step');
  const prevBtn = document.getElementById('quiz-prev');
  const nextBtn = document.getElementById('quiz-next');
  const progressFill = document.querySelector('.quiz-progress-fill');
  
  let currentStepIdx = 0;
  let userChoices = {
    goal: '',
    style: '',
    experience: ''
  };
  
  steps.forEach((step, stepIdx) => {
    const options = step.querySelectorAll('.quiz-option');
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        
        const cat = opt.getAttribute('data-category');
        const val = opt.getAttribute('data-value');
        userChoices[cat] = val;
        
        setTimeout(() => {
          advanceQuiz(1);
        }, 300);
      });
      
      opt.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          options.forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          
          const cat = opt.getAttribute('data-category');
          const val = opt.getAttribute('data-value');
          userChoices[cat] = val;
          
          setTimeout(() => {
            advanceQuiz(1);
          }, 300);
        }
      });
    });
  });
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => advanceQuiz(-1));
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => advanceQuiz(1));
  }
  
  function advanceQuiz(direction) {
    if (direction > 0 && currentStepIdx < 2) {
      const activeStep = steps[currentStepIdx];
      const hasChosen = activeStep.querySelector('.quiz-option.selected');
      if (!hasChosen) {
        alert('Please select an option to continue.');
        return;
      }
    }
    
    steps[currentStepIdx].classList.remove('active');
    currentStepIdx += direction;
    
    if (currentStepIdx < 0) currentStepIdx = 0;
    
    steps[currentStepIdx].classList.add('active');
    
    const progressPerc = ((currentStepIdx + 1) / 3) * 100;
    if (progressFill) progressFill.style.width = `${progressPerc}%`;
    
    if (prevBtn) prevBtn.style.visibility = currentStepIdx > 0 && currentStepIdx < 3 ? 'visible' : 'hidden';
    if (nextBtn) nextBtn.style.display = currentStepIdx === 2 ? 'none' : 'block';
    
    if (currentStepIdx === 3) {
      if (prevBtn) prevBtn.style.visibility = 'hidden';
      if (nextBtn) nextBtn.style.display = 'none';
      if (progressFill) progressFill.style.width = `100%`;
      displayQuizMatch();
    }
  }
  
  function displayQuizMatch() {
    const resultBox = document.getElementById('quiz-results');
    const loadingBox = document.getElementById('quiz-loading');
    if (!resultBox || !loadingBox) return;
    
    loadingBox.style.display = 'block';
    resultBox.style.display = 'none';
    
    setTimeout(() => {
      loadingBox.style.display = 'none';
      resultBox.style.display = 'block';
      
      const matchAvatar = document.getElementById('match-avatar');
      const matchName = document.getElementById('match-name');
      const matchSpec = document.getElementById('match-spec');
      const matchBio = document.getElementById('match-bio');
      
      let matchedTrainer = {
        name: 'Marcus Thorne',
        avatar: 'images/athlete_male.webp',
        spec: 'Elite Hypertrophy & Strength Bio-mechanics',
        bio: 'With 12+ years of conditioning competitive bodybuilders, Marcus crafts ultra-precise biomechanical programs that guarantee results without skeletal wear.'
      };
      
      if (userChoices.goal === 'fatloss' || userChoices.style === 'crossfit') {
        matchedTrainer = {
          name: 'Elena Rostova',
          avatar: 'images/athlete_female.webp',
          spec: 'High-Intensity Athletic Conditioning & Nutrition',
          bio: 'Elena is a former Olympic conditioning assistant who specializes in accelerated adipose optimization, metabolic remodeling, and functional endurance.'
        };
      }
      
      if (matchAvatar) matchAvatar.src = matchedTrainer.avatar;
      if (matchName) matchName.textContent = matchedTrainer.name;
      if (matchSpec) matchSpec.textContent = matchedTrainer.spec;
      if (matchBio) matchBio.textContent = matchedTrainer.bio;
      
    }, 1500);
  }
  
  const resetBtn = document.getElementById('quiz-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      currentStepIdx = 0;
      userChoices = { goal: '', style: '', experience: '' };
      
      steps.forEach(step => {
        step.classList.remove('active');
        const options = step.querySelectorAll('.quiz-option');
        options.forEach(o => o.classList.remove('selected'));
      });
      
      steps[0].classList.add('active');
      if (progressFill) progressFill.style.width = '33.3%';
      if (prevBtn) prevBtn.style.visibility = 'hidden';
      if (nextBtn) nextBtn.style.display = 'block';
      
      document.getElementById('quiz-results').style.display = 'none';
      document.getElementById('quiz-loading').style.display = 'none';
    });
  }
}

/* 10. High-End Custom popup Modals using <dialog> */
function initTrainerModals() {
  const modalTriggers = document.querySelectorAll('.trainer-modal-trigger');
  if (modalTriggers.length === 0) return;
  
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.getAttribute('data-dialog');
      const dialog = document.getElementById(modalId);
      if (dialog) {
        dialog.showModal();
        document.body.style.overflow = 'hidden';
      }
    });
  });
  
  const closeButtons = document.querySelectorAll('.dialog-close');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const dialog = btn.closest('dialog');
      if (dialog) {
        dialog.close();
        document.body.style.overflow = '';
      }
    });
  });
  
  const dialogs = document.querySelectorAll('dialog.trainer-dialog');
  dialogs.forEach(dialog => {
    dialog.addEventListener('click', (e) => {
      const rect = dialog.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        dialog.close();
        document.body.style.overflow = '';
      }
    });
    
    // Reset overflow on escape key close
    dialog.addEventListener('cancel', () => {
      document.body.style.overflow = '';
    });
  });
}

/* 11. Interactive Form Submission AJAX Interceptors */
function initFormInterceptors() {
  const forms = document.querySelectorAll('form[data-premium-form]');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if (!btn) return;
      
      const inputs = form.querySelectorAll('input, select, textarea, button');
      inputs.forEach(i => i.disabled = true);
      
      const originalText = btn.innerHTML;
      btn.innerHTML = `<span class="premium-form-spinner"></span> COMPILING METRICS...`;
      
      // Inject CSS spinner styles if not already present
      if (!document.getElementById('premium-spinner-style')) {
        const style = document.createElement('style');
        style.id = 'premium-spinner-style';
        style.textContent = `
          .premium-form-spinner {
            display: inline-block;
            width: 16px;
            height: 16px;
            border: 2px solid rgba(255,255,255,0.2);
            border-top-color: #fff;
            border-radius: 50%;
            animation: spin 0.8s infinite linear;
            vertical-align: middle;
            margin-right: 8px;
          }
        `;
        document.head.appendChild(style);
      }
      
      setTimeout(() => {
        form.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        form.style.opacity = '0';
        form.style.transform = 'translateY(-15px)';
        
        setTimeout(() => {
          const parent = form.parentNode;
          const successPanel = document.createElement('div');
          successPanel.className = 'reveal revealed';
          successPanel.style.padding = '40px';
          successPanel.style.backgroundColor = 'var(--bg-secondary)';
          successPanel.style.borderRadius = '8px';
          successPanel.style.border = '1px solid var(--accent-primary)';
          successPanel.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.5)';
          successPanel.style.textAlign = 'center';
          successPanel.style.animation = 'scaleUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
          
          successPanel.innerHTML = `
            <div style="width: 70px; height: 70px; border-radius: 50%; background: rgba(34, 197, 94, 0.1); border: 2px solid var(--color-success); display: flex; align-items: center; justify-content: center; margin: 0 auto 25px; color: var(--color-success); box-shadow: 0 0 20px rgba(34, 197, 94, 0.2);">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <span class="program-card-tag" style="background: rgba(34, 197, 94, 0.1); color: var(--color-success); border: 1px solid rgba(34, 197, 94, 0.2); margin-bottom: 15px;">ONBOARDING INITIATED</span>
            <h3 style="font-size: 2.2rem; margin-top: 10px; margin-bottom: 10px; line-height: 1.1;">DIAGNOSTICS SLOT SECURED</h3>
            <p style="max-width: 500px; margin: 0 auto 25px; color: var(--text-muted); font-size: 0.95rem;">
              Your high-performance profiling reservation has been registered. An APEX concierge will coordinate metrics and contact options in 60 minutes via encrypted channels.
            </p>
            <button class="btn btn-secondary" onclick="location.reload()" style="padding: 10px 24px; font-size: 0.9rem;">Submit Another Request</button>
          `;
          
          form.style.display = 'none';
          parent.appendChild(successPanel);
        }, 500);
        
      }, 1800);
    });
  });
}
