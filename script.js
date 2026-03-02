// ===== STACKLY REAL ESTATE - MAIN JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== DOM ELEMENTS =====
    const logoHeader = document.getElementById('logoHeader');
    const logoFooter = document.getElementById('logoFooter');
    const navItems = document.querySelectorAll('.nav-item');
    const homeTrigger = document.querySelector('.home-trigger');
    const home2Link = document.querySelector('.home2-link');
    const aboutLink = document.querySelector('a[href="#about"]');
    const serviceLink = document.querySelector('a[href="#service"]');
    const dashboardLink = document.querySelector('a[href="#dashboard"]');
    const signupBtn = document.getElementById('signupBtn');
    const loginBtn = document.getElementById('loginBtn');
    const signupModal = document.getElementById('signupModal');
    const loginModal = document.getElementById('loginModal');
    const errorPage = document.getElementById('errorPage');
    const goHomeBtn = document.getElementById('goHomeBtn');
    const closeSignup = document.getElementById('closeSignup');
    const closeLogin = document.getElementById('closeLogin');
    const backFromSignup = document.getElementById('backFromSignup');
    const backFromLogin = document.getElementById('backFromLogin');
    const initializingOverlay = document.getElementById('initializingOverlay');
    const weatherSignup = document.querySelector('.weather-signup');
    const weatherLogin = document.querySelector('.weather-login');
    
    // ===== UPDATE DATE AND TIME =====
    function updateDateTime() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
        });
        const dateStr = now.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        }).replace(/\//g, '-');
        
        const datetimeSpan = document.querySelector('.datetime');
        if (datetimeSpan) {
            datetimeSpan.innerHTML = `
                <span><i class="fas fa-globe"></i> ENG | IN</span>
                <span><i class="fas fa-clock"></i> ${timeStr}</span>
                <span><i class="fas fa-calendar"></i> ${dateStr}</span>
                <span><i class="fas fa-chart-line"></i> NIFTY -1.56%</span>
            `;
        }
    }
    
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    // ===== LOGO CLICK - REFRESH WITH INITIALIZING =====
    function handleLogoClick(e) {
        e.preventDefault();
        
        // Show initializing overlay
        initializingOverlay.classList.remove('hidden');
        
        // After 1 second, hide overlay and scroll to top
        setTimeout(() => {
            initializingOverlay.classList.add('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Update active nav
            navItems.forEach(nav => nav.classList.remove('active'));
            homeTrigger.classList.add('active');
            
            // Update URL
            history.pushState(null, null, '#home');
        }, 1000);
    }
    
    logoHeader.addEventListener('click', handleLogoClick);
    logoFooter.addEventListener('click', handleLogoClick);
    
    // ===== SMOOTH SCROLL FOR NAVIGATION =====
    function smoothScroll(targetId) {
        const target = document.querySelector(targetId);
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }
    
    // HOME button - scrolls to home section
    homeTrigger.addEventListener('click', function(e) {
        e.preventDefault();
        smoothScroll('#home');
        
        // Update active nav
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        
        history.pushState(null, null, '#home');
    });
    
    // Home 2 link - scrolls to home2 section
    home2Link.addEventListener('click', function(e) {
        e.preventDefault();
        smoothScroll('#home2-section');
    });
    
    // ABOUT button - scrolls to about section
    aboutLink.addEventListener('click', function(e) {
        e.preventDefault();
        smoothScroll('#about');
        
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        history.pushState(null, null, '#about');
    });
    
    // SERVICE button - scrolls to service section
    serviceLink.addEventListener('click', function(e) {
        e.preventDefault();
        smoothScroll('#service');
        
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        history.pushState(null, null, '#service');
    });
    
    // DASHBOARD button - scrolls to dashboard section
    dashboardLink.addEventListener('click', function(e) {
        e.preventDefault();
        smoothScroll('#dashboard');
        
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        history.pushState(null, null, '#dashboard');
    });
    
    // ===== BROWSER BACK/FORWARD =====
    window.addEventListener('popstate', function() {
        const hash = window.location.hash || '#home';
        const target = document.querySelector(hash);
        
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
        
        // Update active nav
        navItems.forEach(nav => {
            nav.classList.remove('active');
            if (nav.getAttribute('href') === hash) {
                nav.classList.add('active');
            }
        });
    });
    
    // ===== SHOW 404 PAGE FOR ALL OTHER BUTTONS =====
    function show404Page() {
        if (errorPage) {
            errorPage.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function hide404Page() {
        if (errorPage) {
            errorPage.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }
    
    // Footer links and social icons show 404
    document.querySelectorAll('.footer-link, .social-link, .tag').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            show404Page();
        });
    });
    
    // Go Home button
    goHomeBtn.addEventListener('click', function() {
        hide404Page();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // ===== MODAL FUNCTIONALITY =====
    
    // Open signup modal
    function openSignupModal(e) {
        e.preventDefault();
        signupModal.style.display = 'flex';
    }
    
    signupBtn.addEventListener('click', openSignupModal);
    if (weatherSignup) weatherSignup.addEventListener('click', openSignupModal);
    
    // Open login modal
    function openLoginModal(e) {
        e.preventDefault();
        loginModal.style.display = 'flex';
    }
    
    loginBtn.addEventListener('click', openLoginModal);
    if (weatherLogin) weatherLogin.addEventListener('click', openLoginModal);
    
    // Close modals
    closeSignup.addEventListener('click', () => signupModal.style.display = 'none');
    closeLogin.addEventListener('click', () => loginModal.style.display = 'none');
    
    // Back buttons
    backFromSignup.addEventListener('click', () => signupModal.style.display = 'none');
    backFromLogin.addEventListener('click', () => loginModal.style.display = 'none');
    
    // Switch between modals
    document.getElementById('switchToLogin')?.addEventListener('click', function(e) {
        e.preventDefault();
        signupModal.style.display = 'none';
        loginModal.style.display = 'flex';
    });
    
    document.getElementById('switchToSignup')?.addEventListener('click', function(e) {
        e.preventDefault();
        loginModal.style.display = 'none';
        signupModal.style.display = 'flex';
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === signupModal) signupModal.style.display = 'none';
        if (e.target === loginModal) loginModal.style.display = 'none';
        if (e.target === errorPage) hide404Page();
    });
    
    // Modal buttons
    document.querySelectorAll('.modal-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Demo mode - account creation/login would happen here');
            signupModal.style.display = 'none';
            loginModal.style.display = 'none';
        });
    });
    
    // ===== ACTIVE NAVIGATION ON SCROLL =====
    function setActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNav);
    
    console.log('Stackly website loaded successfully!');
});