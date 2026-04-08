// Tailwind Configuration
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                dark: '#0f172a',
                emerald: {
                    500: '#10b981',
                    600: '#059669',
                    700: '#047857',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                poppins: ['Poppins', 'sans-serif'],
            }
        }
    }
}

// Theme Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

// On page load or when changing themes, best to add inline in `head` to avoid FOUC
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

// Function to update the icons based on the current theme
function updateThemeIcons() {
    if (document.documentElement.classList.contains('dark')) {
        themeToggleLightIcon?.classList.remove('hidden');
        themeToggleDarkIcon?.classList.add('hidden');
    } else {
        themeToggleLightIcon?.classList.add('hidden');
        themeToggleDarkIcon?.classList.remove('hidden');
    }
}

// Event listener for the toggle button
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('theme-toggle');
    updateThemeIcons();

    btn?.addEventListener('click', function() {
        // ... (existing theme toggle logic)
        themeToggleDarkIcon?.classList.toggle('hidden');
        themeToggleLightIcon?.classList.toggle('hidden');

        if (localStorage.getItem('color-theme')) {
            if (localStorage.getItem('color-theme') === 'light') {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            } else {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            }
        } else {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            }
        }
    });

    // Mobile Menu Logic
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function openMobileMenu() {
        mobileMenuDrawer?.classList.remove('translate-x-full');
        mobileMenuDrawer?.classList.add('translate-x-0');
        mobileMenuOverlay?.classList.remove('hidden');
        setTimeout(() => {
            mobileMenuOverlay?.classList.remove('opacity-0');
            mobileMenuOverlay?.classList.add('opacity-100');
        }, 10);
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        mobileMenuDrawer?.classList.remove('translate-x-0');
        mobileMenuDrawer?.classList.add('translate-x-full');
        mobileMenuOverlay?.classList.remove('opacity-100');
        mobileMenuOverlay?.classList.add('opacity-0');
        setTimeout(() => {
            mobileMenuOverlay?.classList.add('hidden');
        }, 300);
        document.body.style.overflow = '';
    }

    mobileMenuToggle?.addEventListener('click', openMobileMenu);
    mobileMenuClose?.addEventListener('click', closeMobileMenu);
    mobileMenuOverlay?.addEventListener('click', closeMobileMenu);

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Page Loader Logic
    const pageLoader = document.getElementById('page-loader');
    if (pageLoader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                pageLoader.style.opacity = '0';
                setTimeout(() => {
                    pageLoader.remove();
                }, 700);
            }, 1800); // 1.8s for the SVG drawing to complete
        });
    }

    // Text Reveal Animation Logic (Intersection Observer)
    const revealTexts = document.querySelectorAll('.reveal-text');
    const revealObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealTexts.forEach(text => {
        revealObserver.observe(text);
    });

    // ... (existing scroll progress logic)
    window.addEventListener('scroll', () => {
        const scrollBar = document.getElementById('scroll-progress-bar');
        if (scrollBar) {
            const winScroll = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            if (scrolled >= 0) {
                scrollBar.style.width = scrolled + "%";
            }
        }
    });

    // Master UI/UX Creative Suite Integration
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        const cursorDot = document.getElementById('cursor-dot');
        const cursorOutline = document.getElementById('cursor-outline');
        const magneticBtns = document.querySelectorAll('.btn-magnetic');
        const parallaxShapes = document.querySelectorAll('.parallax-shape');

        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        // 1. Custom Cursor LERP Logic
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instant dot movement
            if (cursorDot) {
                cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
            }
        });

        const animateCursor = () => {
            // LERP for smooth outline follow
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;

            if (cursorOutline) {
                cursorOutline.style.transform = `translate(${outlineX - 16}px, ${outlineY - 16}px)`;
            }
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Cursor Interactions (Hover effects)
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .group');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline?.classList.add('scale-150', 'bg-emerald-500/10', 'border-emerald-500/50');
                if (el.classList.contains('project-card') || el.closest('#projects')) {
                    cursorOutline?.querySelector('span')?.classList.remove('opacity-0');
                    cursorOutline?.querySelector('span')?.classList.add('opacity-100');
                }
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline?.classList.remove('scale-150', 'bg-emerald-500/10', 'border-emerald-500/50');
                cursorOutline?.querySelector('span')?.classList.add('opacity-0');
                cursorOutline?.querySelector('span')?.classList.remove('opacity-100');
            });
        });

        // 2. Magnetic Button Effect
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = `translate(0px, 0px)`;
            });
        });

        // 3. Floating Parallax BG Logic
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX - window.innerWidth / 2) * 0.01;
            const y = (e.clientY - window.innerHeight / 2) * 0.01;

            parallaxShapes.forEach(shape => {
                const speed = shape.getAttribute('data-speed') || 0.05;
                shape.style.transform = `translate(${x * speed * 100}px, ${y * speed * 100}px)`;
            });
        });
    }
});
