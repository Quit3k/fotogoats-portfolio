document.addEventListener('DOMContentLoaded', () => {

    const isMobile = () => window.innerWidth <= 992;
    gsap.registerPlugin(ScrollTrigger);

    // ############## ANIMACJA EKRANU POWITALNEGO #####################
    const loaderTimeline = gsap.timeline();
    loaderTimeline
        .to('.loader-logo', { opacity: 1, duration: 1, ease: 'power2.out' })
        .to('.loader-logo', { opacity: 0, duration: 0.5, ease: 'power2.in' }, '+=1')
        .to('.loader-bg-left', { xPercent: -100, duration: 1, ease: 'power2.inOut' }, '-=0.5')
        .to('.loader-bg-right', { xPercent: 100, duration: 1, ease: 'power2.inOut' }, '<')
        .set('.loader', { display: 'none' })
        .call(() => document.body.classList.remove('is-loading'));
    
    loaderTimeline.from('.hero-background', { scale: 1.3, duration: 1.5, ease: 'power2.out' }, '-=0.8');
    loaderTimeline.from('.hero-title', { y: 50, opacity: 0, duration: 1, ease: 'power2.out' }, '-=1');

    // ############## OBSŁUGA MENU HAMBURGEROWEGO #####################
    const hamburgerBtn = document.getElementById('hamburger-button');
    const mobileNavPanel = document.getElementById('mobile-nav-panel');
    const toggleMobileMenu = () => {
        const isOpen = hamburgerBtn.classList.toggle('is-open');
        mobileNavPanel.classList.toggle('is-open', isOpen);
        document.body.classList.toggle('is-loading', isOpen);
    };
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
    mobileNavPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', toggleMobileMenu));

    // ############## ZMIANA TŁA NAWIGACJI PRZY PRZEWIJANIU #####################
    const header = document.getElementById('main-header');
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: { className: 'scrolled', targets: header }
    });

    // ############## SEKCJA PROJEKTY (FLIP CARDS) - LOGIKA #####################
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('is-flipped');
        });
    });

    // ############## PORTFOLIO - ISOTOPE I FILTROWANIE #####################
    const grid = document.querySelector('.portfolio-grid');
    if (grid) {
        imagesLoaded(grid, function() {
            const iso = new Isotope(grid, { itemSelector: '.grid-item', layoutMode: 'masonry', percentPosition: true, masonry: { columnWidth: '.grid-item' } });
            const filterButtons = document.querySelector('.filter-buttons');
            filterButtons.addEventListener('click', (event) => {
                if (!event.target.matches('button')) return;
                const filterValue = event.target.getAttribute('data-filter');
                iso.arrange({ filter: filterValue });
                filterButtons.querySelector('.active').classList.remove('active');
                event.target.classList.add('active');
            });
        });
    }

    // ############## LIGHTBOX PORTFOLIO - LOGIKA Z BLOKADĄ NA MOBILE #####################
    const portfolioLightbox = document.getElementById('portfolio-lightbox');
    if (portfolioLightbox) {
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxCamera = document.getElementById('lightbox-camera');
        const lightboxLens = document.getElementById('lightbox-lens');
        const lightboxSettings = document.getElementById('lightbox-settings');
        const lightboxClose = portfolioLightbox.querySelector('.lightbox-close');
        const lightboxOverlay = portfolioLightbox.querySelector('.lightbox-overlay');

        const openLightbox = (data) => {
            lightboxImg.setAttribute('src', data.src);
            lightboxTitle.textContent = data.title;
            lightboxCamera.textContent = data.camera;
            lightboxLens.textContent = data.lens;
            lightboxSettings.textContent = data.settings;
            document.body.classList.add('lightbox-open');
            gsap.to(portfolioLightbox, { autoAlpha: 1, duration: 0.3 });
            gsap.from('.lightbox-content', { scale: 0.9, opacity: 0, duration: 0.3, ease: 'power2.out' });
        };
        const closeLightbox = () => { gsap.to(portfolioLightbox, { autoAlpha: 0, duration: 0.3, onComplete: () => document.body.classList.remove('lightbox-open') }); };
        
        document.querySelectorAll('.grid-item a').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                // WAŻNA POPRAWKA: Uruchom lightbox tylko jeśli nie jest to widok mobilny
                if (!isMobile()) {
                    const data = { src: el.href, title: el.dataset.title, camera: el.dataset.camera, lens: el.dataset.lens, settings: el.dataset.settings, };
                    openLightbox(data);
                }
            });
        });
        
        lightboxClose.addEventListener('click', closeLightbox);
        lightboxOverlay.addEventListener('click', closeLightbox);
    }
    
    // ############## FADE-IN DLA SEKCJI "O MNIE" #####################
    gsap.from(".about-me-container > *", {
        scrollTrigger: {
            trigger: ".about-me-section",
            start: "top 50%",
            toggleActions: "play none none none"
        },
        opacity: 0, y: 50, stagger: 0.3, duration: 1, ease: "power2.out"
    });

    // ############## PŁYNNE PRZEWIJANIE DO SEKCJI #####################
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) { targetElement.scrollIntoView({ behavior: 'smooth' }); }
        });
    });

    // ############## DYNAMICZNA DATA W STOPCE #####################
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
});