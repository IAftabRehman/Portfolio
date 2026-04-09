/**
 * Consolidated Portfolio Script
 * Merged from individual modules into a single monolithic file.
 */

const serviceID = window.env.service_i8rseu3;
const templateID = window.env.template_2e25kq2;
const publicKey = window.env.YjBNMmBXTTACHPNhpU;


const isAvailable = true;

document.addEventListener('DOMContentLoaded', () => {
    // === 1. Theme Manager ===
    const initTheme = () => {
        const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
        const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');
        const themeToggleBtn = document.getElementById('theme-toggle');
        const updateIcons = () => {
            const isDark = document.documentElement.classList.contains('dark');
            if (isDark) {
                themeToggleLightIcon?.classList.remove('hidden');
                themeToggleDarkIcon?.classList.add('hidden');
            } else {
                themeToggleLightIcon?.classList.add('hidden');
                themeToggleDarkIcon?.classList.remove('hidden');
            }
        };

        // Sync icons with initial state (set by head script)
        updateIcons();

        themeToggleBtn?.addEventListener('click', () => {
            const isDark = document.documentElement.classList.toggle('dark');
            localStorage.setItem('color-theme', isDark ? 'dark' : 'light');
            updateIcons();
        });
    };

    // === 2. Three.js Experience ===
    const initThreeExperience = () => {
        const canvas = document.getElementById('three-canvas');
        if (!canvas || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const geometry = new THREE.IcosahedronGeometry(2, 2);
        const material = new THREE.MeshBasicMaterial({
            color: 0x10b981,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });
        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        camera.position.z = 5;

        const mouse = { x: 0, y: 0 };
        window.addEventListener('mousemove', (event) => {
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        });

        const animate = () => {
            requestAnimationFrame(animate);
            sphere.rotation.y += 0.002;
            sphere.rotation.x += 0.001;
            sphere.rotation.x += (mouse.y * 0.5 - sphere.rotation.x) * 0.05;
            sphere.rotation.y += (mouse.x * 0.5 - sphere.rotation.y) * 0.05;
            renderer.render(scene, camera);
        };
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    };

    // === 3. Bento Grid & Skeletons ===
    const initBentoInteractions = () => {
        const skeletons = document.querySelectorAll('.skeleton-card');

        // Render project cards first
        renderProjectCards();

        const contentCards = document.querySelectorAll('.content-card');

        if (skeletons.length > 0) {
            setTimeout(() => {
                skeletons.forEach(s => s.classList.add('opacity-0', 'pointer-events-none'));
                contentCards.forEach(c => {
                    c.classList.remove('hidden');
                    c.classList.add('animate__animated', 'animate__fadeIn');
                });
                // Re-initialize dynamic card listeners after render
                initVideoMockups();
                initTechGlow();
            }, 1500);
        }

        const bentoCards = document.querySelectorAll('.bento-card');
        bentoCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (centerY - y) / 15;
                const rotateY = (x - centerX) / 15;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
            });
        });
    };

    const initVideoMockups = () => {
        const videos = document.querySelectorAll('.project-video');
        videos.forEach(video => {
            const card = video.closest('.bento-card');
            card.addEventListener('mouseenter', () => video.play().catch(() => { }));
            card.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        });
    };

    // === 4. Navigation & Scroll ===
    const initNavigation = () => {
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        const mobileMenuClose = document.getElementById('mobile-menu-close');
        const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
        const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
        const navLinks = document.querySelectorAll('.nav-link');
        const navLine = document.getElementById('nav-underline');

        // Sliding Underline Logic
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', (e) => {
                const rect = link.getBoundingClientRect();
                const containerRect = document.getElementById('nav-container').getBoundingClientRect();
                if (navLine) {
                    navLine.style.width = `${rect.width}px`;
                    navLine.style.left = `${rect.left - containerRect.left}px`;
                    navLine.style.opacity = '1';
                }
            });

            link.addEventListener('mouseleave', () => {
                if (navLine) navLine.style.opacity = '0';
            });
        });

        mobileMenuToggle?.addEventListener('click', () => {
            mobileMenuDrawer?.classList.remove('translate-x-full');
            mobileMenuOverlay?.classList.remove('hidden');
            setTimeout(() => mobileMenuOverlay?.classList.add('opacity-100'), 10);
            document.body.style.overflow = 'hidden';
        });

        const closeMenu = () => {
            mobileMenuDrawer?.classList.add('translate-x-full');
            mobileMenuOverlay?.classList.remove('opacity-100');
            setTimeout(() => mobileMenuOverlay?.classList.add('hidden'), 300);
            document.body.style.overflow = '';
        };

        mobileMenuClose?.addEventListener('click', closeMenu);
        mobileMenuOverlay?.addEventListener('click', closeMenu);

        const scrollBar = document.getElementById('scroll-progress-bar');
        const sidebar = document.getElementById('quick-action-sidebar');

        window.addEventListener('scroll', () => {
            const winScroll = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            if (scrollBar) scrollBar.style.width = scrolled + "%";

            // Sidebar visibility (Trigger at 400px)
            if (winScroll > 400) {
                sidebar?.classList.remove('opacity-0', '-translate-x-10');
            } else {
                sidebar?.classList.add('opacity-0', '-translate-x-10');
            }
        });
    };

    // === 5. High-End Interactions (Cursor & Parallax) ===
    const initInteractions = () => {
        const isDesktop = window.matchMedia('(pointer: fine)').matches;
        if (!isDesktop) return;

        const cursorDot = document.getElementById('cursor-dot');
        const cursorOutline = document.getElementById('cursor-outline');
        if (!cursorDot || !cursorOutline) return;

        let mouseX = 0, mouseY = 0;
        let dotX = 0, dotY = 0;
        let outlineX = 0, outlineY = 0;

        // Lerp helper
        const lerp = (start, end, amt) => (1 - amt) * start + amt * end;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.opacity = '1';
            cursorOutline.style.opacity = '1';
        });

        const animate = () => {
            // Smooth trailing for outline & dot
            dotX = lerp(dotX, mouseX, 0.2);
            dotY = lerp(dotY, mouseY, 0.2);
            outlineX = lerp(outlineX, mouseX, 0.1);
            outlineY = lerp(outlineY, mouseY, 0.1);

            cursorDot.style.transform = `translate(${dotX}px, ${dotY}px)`;
            cursorOutline.style.transform = `translate(${outlineX - 16}px, ${outlineY - 16}px)`;

            // Combined Parallax Logic
            const scrollY = window.scrollY;
            const shapes = document.querySelectorAll('.parallax-shape');
            shapes.forEach(shape => {
                const speed = parseFloat(shape.dataset.speed) || 0.05;
                const mX = (window.innerWidth / 2 - mouseX) * speed;
                const mY = (window.innerHeight / 2 - mouseY) * speed;
                const sY = scrollY * (speed * 0.5);
                shape.style.transform = `translate(${mX}px, ${mY + sY}px)`;
            });

            requestAnimationFrame(animate);
        };
        animate();

        // Cursor State Listeners
        const interactiveEls = document.querySelectorAll('a, button, .bento-card, .view-details-btn');
        interactiveEls.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.classList.add('hovering');
                const text = el.classList.contains('view-details-btn') ? 'View' : 'Click';
                cursorOutline.querySelector('.cursor-text').textContent = text;
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.classList.remove('hovering');
            });
        });
    };

    // === 6. Magnetic Buttons ===
    const initMagneticButtons = () => {
        const isDesktop = window.matchMedia('(pointer: fine)').matches;
        if (!isDesktop) return;

        const buttons = document.querySelectorAll('.btn-magnetic');

        buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const btnX = rect.left + rect.width / 2;
                const btnY = rect.top + rect.height / 2;

                const distanceX = e.clientX - btnX;
                const distanceY = e.clientY - btnY;
                const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

                if (distance < 100) { // Detection radius
                    const moveX = distanceX * 0.3;
                    const moveY = distanceY * 0.3;
                    btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
                }
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    };

    // === 6. Observers (Reveal & Skill Bars) ===
    const initObservers = () => {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        };

        const revealObserver = new IntersectionObserver(revealCallback, { threshold: 0.1 });
        document.querySelectorAll('.reveal-text').forEach(text => revealObserver.observe(text));

        const skillCallback = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const target = bar.dataset.target;
                    bar.style.width = target + '%';
                }
            });
        };

        const skillObserver = new IntersectionObserver(skillCallback, { threshold: 0.1 });
        document.querySelectorAll('.skill-bar-fill').forEach(bar => skillObserver.observe(bar));
    };

    // === 7. Testimonials ===
    const initTestimonials = () => {
        const track = document.querySelector('.testimonial-track');
        if (!track) return;

        let index = 0;
        const cards = document.querySelectorAll('.testimonial-card');
        const total = cards.length;

        const nextSlide = () => {
            index = (index + 1) % total;
            const shift = index * (100 / (window.innerWidth < 768 ? 1 : 3));
            track.style.transform = `translateX(-${shift}%)`;
        };

        setInterval(nextSlide, 5000);
    };

    // === 8. Dynamic Project Engine (JSON) ===
    const PROJECTS_JSON = [
        {
            id: 'task-manager',
            title: 'Task Management System',
            category: 'Firebase',
            description: 'High-performance orchestration for teams with real-time sync and 30% optimized load times.',
            tech: ['flutter', 'firebase', 'provider'],
            isMain: true,
            icon: 'fa-tasks',
            video: 'https://assets.mixkit.co/videos/preview/mixkit-mobile-app-interface-3115-large.mp4',
            details: {
                problem: 'Teams struggle with cross-platform synchronization and offline task persistence, leading to fragmented workflows.',
                solution: 'Built a multi-tenant Flutter architecture with a local-first Hive DB and Firebase real-time sync.',
                features: ['Reduced load times by 30%', 'Real-time multi-user collaboration', 'Offline-first architecture']
            }
        },
        {
            id: 'covid-tracker',
            title: 'Covid-19 Global Tracker',
            category: 'Live API',
            description: 'Precision in data visualization with interactive heatmaps and global trend analysis.',
            tech: ['api'],
            isMain: false,
            icon: 'fa-chart-line',
            details: {
                problem: 'Lack of centralized, real-time data visualization during the pandemic.',
                solution: 'Leveraged RESTful APIs and advanced data visualization techniques in Flutter.',
                features: ['Real-time fetching from WHO APIs', 'Interactive timeline charts', 'Optimized data caching']
            }
        },
        {
            id: 'elite-store',
            title: 'Elite Store UI',
            category: 'UI/UX Mastery',
            description: 'Glassmorphic product layouts with high-fidelity transitions and premium tactile feel.',
            tech: ['flutter', 'provider'],
            isMain: false,
            icon: 'fa-shopping-bag',
            details: {
                problem: 'Standard mobile e-commerce experiences often feel static and lack a premium feel.',
                solution: 'Developed a high-fidelity Flutter UI kit focusing on glassmorphic depth.',
                features: ['Custom glassmorphic widgets', 'Physics-based scroll interactions', '60FPS transitions']
            }
        },
        {
            id: 'crypto-pro',
            title: 'Crypto Pro Dashboard',
            category: 'Live API',
            description: 'Real-time market analytics and price alerts integration using WebSockets.',
            tech: ['rest-api', 'provider'],
            isMain: false,
            icon: 'fa-bitcoin-sign',
            details: {
                problem: 'Crypto traders need instant, reliable access to volatile market data.',
                solution: 'Built a streamlined dashboard integrating Binance APIs and WebSockets.',
                features: ['WebSocket data integration', 'Custom price alert system', 'Optimized state management']
            }
        },
        {
            id: 'barcode-scanner',
            title: 'Bar Code & QR Scanner',
            category: 'Hardware Sync',
            description: 'Native camera integration for instant decoding across 10+ formats.',
            tech: ['flutter'],
            isMain: false,
            icon: 'fa-barcode',
            details: {
                problem: 'Standard scanner apps often struggle with low-light decoding.',
                solution: 'Integrated Google ML Kit with custom native camera controller optimization.',
                features: ['10+ format support', 'Near-zero latency feed', 'Batch processing mode']
            }
        },
        {
            id: 'notes-keeper',
            title: 'Notes Keeper App',
            category: 'Provider',
            description: 'Local storage app using Provider and SharedPreference for data persistence.',
            tech: ['provider'],
            isMain: false,
            icon: 'fa-sticky-note',
            details: {
                problem: 'Users need a simple, fast way to manage local data without server dependency.',
                solution: 'Built a local storage app with clean Provider state management.',
                features: ['Clean Code Architecture', 'Performance Optimized', 'User-Centric UI']
            }
        }
    ];

    const renderProjectCards = () => {
        const container = document.getElementById('projects-container');
        if (!container) return;

        container.innerHTML = PROJECTS_JSON.map((project, index) => `
            <div class="content-card hidden bento-card ${project.isMain ? 'md:col-span-2 md:row-span-2' : ''} group relative glass-card rounded-3xl overflow-hidden transition-all duration-500"
                data-aos="${project.isMain ? 'zoom-in' : 'fade-up'}" data-tech="${project.tech.join(',')}" data-project="${project.id}">
                
                ${project.video ? `
                <div class="h-64 bg-slate-800 relative flex items-center justify-center overflow-hidden">
                    <video class="project-video absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 pointer-events-none" muted loop playsinline>
                        <source src="${project.video}" type="video/mp4">
                    </video>
                    <i class="fas ${project.icon} text-6xl text-emerald-500/20 group-hover:opacity-0 transition-opacity duration-500"></i>
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                </div>
                ` : `
                <div class="flex justify-between items-start p-8 pb-0">
                    <div>
                        <span class="text-emerald-500 text-[10px] font-bold uppercase tracking-widest">${project.category}</span>
                        <h4 class="text-xl font-bold text-white mt-1">${project.title}</h4>
                    </div>
                    <div class="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                        <i class="fas ${project.icon}"></i>
                    </div>
                </div>
                `}

                <div class="p-8 ${project.video ? '' : 'pt-4'}">
                    ${project.video ? `
                    <div class="flex flex-wrap gap-2 mb-4">
                        <span class="bg-emerald-500/10 text-emerald-500 text-[10px] px-2.5 py-1 rounded-full font-bold">${project.category}</span>
                    </div>
                    <h4 class="text-2xl font-bold text-white mb-3">${project.title}</h4>
                    ` : ''}
                    <p class="text-gray-400 mb-6 text-sm leading-relaxed">${project.description}</p>
                    <button class="view-details-btn group/btn flex items-center space-x-2 text-emerald-500 font-bold" data-project="${project.id}">
                        <span>Deep Dive</span>
                        <i class="fas fa-arrow-right text-xs transition-transform group-hover/btn:translate-x-1"></i>
                    </button>
                </div>
            </div>
        `).join('');
    };

    const initModals = () => {
        const modal = document.getElementById('project-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalContent = document.getElementById('modal-content');
        const closeModal = document.getElementById('close-modal');

        if (!modal || !closeModal) return;

        const openModal = (projectId) => {
            const project = PROJECTS_JSON.find(p => p.id === projectId);
            if (!project) return;

            const data = project.details;
            modalTitle.textContent = project.title;
            modalContent.innerHTML = `
                <div class="space-y-10">
                    <div class="group/section">
                        <h4 class="text-emerald-500 font-bold uppercase tracking-widest text-sm mb-4 flex items-center">
                            <span class="w-8 h-px bg-emerald-500/30 mr-4"></span> The Problem
                        </h4>
                        <p class="text-gray-400 leading-relaxed text-lg">${data.problem}</p>
                    </div>
                    <div class="group/section">
                        <h4 class="text-emerald-500 font-bold uppercase tracking-widest text-sm mb-4 flex items-center">
                            <span class="w-8 h-px bg-emerald-500/30 mr-4"></span> The Solution
                        </h4>
                        <p class="text-gray-400 leading-relaxed text-lg">${data.solution}</p>
                    </div>
                    <div class="group/section">
                        <h4 class="text-emerald-500 font-bold uppercase tracking-widest text-sm mb-4 flex items-center">
                            <span class="w-8 h-px bg-emerald-500/30 mr-4"></span> Key Features
                        </h4>
                        <ul class="space-y-4">
                            ${data.features.map(f => `
                                <li class="flex items-start text-gray-400">
                                    <i class="fas fa-check-circle text-emerald-500 mt-1.5 mr-4 text-sm"></i>
                                    <span class="text-lg">${f}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            `;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        };

        // Delegate listener for dynamic buttons
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.view-details-btn');
            if (btn) openModal(btn.dataset.project);
        });

        const hideModal = () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = 'auto';
        };

        closeModal.addEventListener('click', hideModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) hideModal();
        });
    };

    // === 9. Dynamic Tech Stack Connection (Pulse Glow & Dim) ===
    const initTechGlow = () => {
        const projectCards = document.querySelectorAll('.bento-card[data-tech]');
        const skillBadges = document.querySelectorAll('.tech-badge');

        if (!projectCards.length || !skillBadges.length) return;

        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const projectTechs = card.dataset.tech.split(',').map(t => t.trim().toLowerCase());

                skillBadges.forEach(badge => {
                    const badgeTechs = badge.dataset.tech.split(',').map(t => t.trim().toLowerCase());

                    // Check if any tech in badge matches project techs
                    const isMatch = badgeTechs.some(bt => projectTechs.includes(bt));

                    if (isMatch) {
                        badge.classList.add('glow-skill');
                        badge.classList.remove('dim-skill');
                    } else {
                        badge.classList.add('dim-skill');
                        badge.classList.remove('glow-skill');
                    }
                });
            });

            card.addEventListener('mouseleave', () => {
                skillBadges.forEach(badge => {
                    badge.classList.remove('glow-skill', 'dim-skill');
                });
            });
        });
    };

    // === 10. Clipboard Email ===
    const initClipboard = () => {
        const copyBtns = document.querySelectorAll('.copy-email');
        const notification = document.getElementById('copy-notification');

        copyBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const email = "iamaftabrehman@gmail.com";

                navigator.clipboard.writeText(email).then(() => {
                    // Position notification near mouse
                    notification.style.left = `${e.clientX}px`;
                    notification.style.top = `${e.clientY - 40}px`;
                    notification.style.opacity = '1';
                    notification.style.transform = 'translateY(0)';

                    setTimeout(() => {
                        notification.style.opacity = '0';
                        notification.style.transform = 'translateY(10px)';
                    }, 2000);
                });
            });
        });
    };

    // === 9. Contact Form (EmailJS) ===
    const initContactForm = () => {
        const contactForm = document.getElementById('contact-form');
        const submitBtn = document.getElementById('submit-btn');
        const btnText = document.getElementById('btn-text');
        const btnSpinner = document.getElementById('btn-spinner');

        if (!contactForm || typeof emailjs === 'undefined') return;

        // Initialize EmailJS with Public Key Aftab1
        emailjs.init("publicID");

        const showNotification = (message, isError = false) => {
            const notification = document.getElementById('copy-notification');
            const navText = notification?.querySelector('span');
            const navIcon = notification?.querySelector('i');

            if (!notification || !navText) return;

            navText.textContent = message;
            notification.classList.remove('bg-emerald-500', 'bg-red-500');
            notification.classList.add(isError ? 'bg-red-500' : 'bg-emerald-500');
            if (navIcon) navIcon.className = isError ? 'fas fa-exclamation-circle' : 'fas fa-check-circle';

            notification.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');
            setTimeout(() => {
                notification.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
            }, 3000);
        };

        const validateEmail = (email) => {
            return String(email)
                .toLowerCase()
                .match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
        };

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('user_name').value;
            const email = document.getElementById('user_email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Simple Validation
            if (!name || !email || !subject || !message) {
                showNotification("Please fill in all fields", true);
                return;
            }

            if (!validateEmail(email)) {
                showNotification("Please enter a valid email", true);
                return;
            }

            // Start Sending state
            submitBtn.disabled = true;
            btnText.textContent = "Sending...";
            btnSpinner.classList.remove('hidden');

            // Send via EmailJS (Vanilla JS Form Send) Aftab1
            emailjs.sendForm('serviceID', 'templateID', contactForm)
                .then(() => {
                    showNotification("Message Sent Successfully!");
                    contactForm.reset();
                })
                .catch((error) => {
                    console.error('EmailJS Error:', error);
                    showNotification("Failed to send message. Please try again.", true);
                })
                .finally(() => {
                    // Reset Button state
                    submitBtn.disabled = false;
                    btnText.textContent = "Send Message";
                    btnSpinner.classList.add('hidden');
                });
        });
    };

    // === 10. Utils (Download CV, Back to Top, Loader) ===
    let downloadCount = 0;

    const initUtils = () => {
        const downloadBtn = document.getElementById('download-cv');

        downloadBtn?.addEventListener('click', (e) => {
            e.preventDefault();

            const text = downloadBtn.querySelector('.btn-text');
            const icon = downloadBtn.querySelector('.btn-icon');
            const loader = downloadBtn.querySelector('.loader-icon');
            const success = downloadBtn.querySelector('.success-icon');

            // 1. Preparing State
            text.textContent = "Preparing PDF...";
            icon.classList.add('hidden');
            loader.classList.remove('hidden');
            downloadBtn.classList.add('pointer-events-none');

            setTimeout(() => {
                // 2. Trigger Download
                const link = document.createElement('a');
                link.href = 'assets/Aftab_Ur_Rehman_Resume.pdf';
                link.download = 'Aftab_Ur_Rehman_Resume.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // 3. Celebrate (Confetti)
                if (typeof confetti !== 'undefined') {
                    confetti({
                        particleCount: 150,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#10b981', '#059669', '#34d399']
                    });
                }

                // 4. Success State
                loader.classList.add('hidden');
                success.classList.remove('hidden');
                text.textContent = "Resume Downloaded!";

                // 5. Tracking
                downloadCount++;
                console.log(`[Analytics] Resume Downloaded - Total: ${downloadCount}`);

                // 6. Reset
                setTimeout(() => {
                    success.classList.add('hidden');
                    icon.classList.remove('hidden');
                    text.textContent = "Download CV";
                    downloadBtn.classList.remove('pointer-events-none');
                }, 3000);
            }, 1000);
        });

        backToTopBtn?.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        const pageLoader = document.getElementById('page-loader');
        if (pageLoader) {
            setTimeout(() => {
                pageLoader.style.opacity = '0';
                setTimeout(() => {
                    pageLoader.remove();
                    // Re-trigger AOS to sync with loader exit
                    if (typeof AOS !== 'undefined') AOS.refresh();
                }, 700);
            }, 2000); // 2 Seconds hold for high-end feel
        }
    };

    // === 11. Availability Status Hub ===
    const updateAvailabilityStatus = () => {
        const statusConfig = {
            true: {
                text: "Available for New Projects",
                footerText: "Open to Work",
                color: "emerald",
                dotPulse: "bg-emerald-400",
                dotStatic: "bg-emerald-500",
                pingClass: "animate-ping-emerald",
                containerBorder: "border-emerald-500/20",
                containerBg: "bg-emerald-500/5",
                heroText: "text-emerald-500"
            },
            false: {
                text: "Currently Booked / Working on a Project",
                footerText: "Currently Booked",
                color: "amber",
                dotPulse: "bg-amber-400",
                dotStatic: "bg-amber-500",
                pingClass: "animate-ping-amber",
                containerBorder: "border-amber-500/20",
                containerBg: "bg-amber-500/5",
                heroText: "text-amber-500"
            }
        };

        const config = statusConfig[isAvailable];

        // Hero Update
        const heroContainer = document.getElementById('status-container-hero');
        const heroText = document.getElementById('status-text-hero');
        const heroDotPulse = document.getElementById('status-dot-pulse-hero');
        const heroDotStatic = document.getElementById('status-dot-static-hero');

        if (heroContainer) {
            heroContainer.className = `inline-flex items-center space-x-2 bg-slate-900/80 backdrop-blur-md ${config.heroText} px-4 py-2 rounded-full text-xs font-bold mb-6 border ${config.containerBorder} shadow-lg transition-all duration-500`;
            heroText.textContent = config.text;
            heroDotPulse.className = `${config.pingClass} absolute inline-flex h-full w-full rounded-full ${config.dotPulse} opacity-75`;
            heroDotStatic.className = `relative inline-flex rounded-full h-2 w-2 ${config.dotStatic}`;
        }

        // Footer Update
        const footerContainer = document.getElementById('status-container-footer');
        const footerText = document.getElementById('status-text-footer');
        const footerDotPulse = document.getElementById('status-dot-pulse-footer');
        const footerDotStatic = document.getElementById('status-dot-static-footer');

        if (footerContainer) {
            footerContainer.className = `inline-flex items-center space-x-2 ${config.containerBg} border ${config.containerBorder} px-4 py-2 rounded-full w-fit transition-all duration-500`;
            footerText.textContent = config.footerText;
            footerText.className = `text-[10px] uppercase font-bold ${config.heroText} tracking-widest`;
            footerDotPulse.className = `${config.pingClass} absolute inline-flex h-full w-full rounded-full ${config.dotPulse} opacity-75`;
            footerDotStatic.className = `relative inline-flex rounded-full h-2 w-2 ${config.dotStatic}`;
        }
    };

    // === 12. Custom Social Tooltips ===
    const initSocialTooltips = () => {
        const tooltip = document.getElementById('social-tooltip');
        const triggerEls = document.querySelectorAll('[data-tip]');

        if (!tooltip) return;

        triggerEls.forEach(el => {
            el.addEventListener('mouseenter', () => {
                tooltip.textContent = el.dataset.tip;
                tooltip.classList.add('active');
            });

            el.addEventListener('mousemove', (e) => {
                const x = e.clientX;
                const y = e.clientY;
                tooltip.style.left = `${x}px`;
                tooltip.style.top = `${y}px`;
            });

            el.addEventListener('mouseleave', () => {
                tooltip.classList.remove('active');
            });
        });
    };

    // === 13. Performance Hub & Resource Auditor ===
    const initPerformanceMonitor = () => {
        const perfBadge = document.getElementById('performance-monitor');
        const loadTimeDisplay = document.getElementById('perf-load-time');

        if (!perfBadge) return;

        window.addEventListener('load', () => {
            setTimeout(() => {
                const navEntry = performance.getEntriesByType('navigation')[0];
                const loadTime = (navEntry.loadEventEnd / 1000).toFixed(2);

                // 1. Update Badge
                if (loadTimeDisplay) loadTimeDisplay.textContent = `${loadTime}s`;

                // 2. Optimization Success Log
                if (navEntry.loadEventEnd < 1500) {
                    console.log(`%c⚡ Performance Optimized: Loaded in ${navEntry.loadEventEnd.toFixed(0)}ms`, "color: #10b981; font-weight: bold; font-size: 12px;");
                }

                // 3. Resource Audit
                const resources = performance.getEntriesByType('resource');
                const heavyResources = resources.filter(r => r.transferSize > 500000); // > 500KB

                if (heavyResources.length > 0) {
                    console.groupCollapsed("%c⚠️ Performance Audit: Heavy Resources Detected", "color: #f59e0b; font-weight: bold;");
                    heavyResources.forEach(r => {
                        console.warn(`${(r.transferSize / 1024 / 1024).toFixed(2)}MB | ${r.name.split('/').pop()} | Type: ${r.initiatorType}`);
                    });
                    console.groupEnd();
                }
            }, 1000); // Delayed to ensure all post-load metrics are captured
        });

        // Toggle visibility with Alt + P
        window.addEventListener('keydown', (e) => {
            if (e.altKey && e.key.toLowerCase() === 'p') {
                perfBadge.classList.toggle('visible');
            }
        });

        // Show on hover of footer connectivity zone
        const connectivityZone = document.querySelector('.social-lift')?.parentElement;
        connectivityZone?.addEventListener('mouseenter', () => perfBadge.classList.add('visible'));
        connectivityZone?.addEventListener('mouseleave', () => perfBadge.classList.remove('visible'));
    };

    // Initialize All
    initTheme();
    initThreeExperience();
    initBentoInteractions();
    initNavigation();
    initInteractions();
    initMagneticButtons();
    initObservers();
    initTestimonials();
    initTechGlow();
    initClipboard();
    initModals();
    initContactForm();
    initUtils();
    updateAvailabilityStatus();
    initSocialTooltips();
    initPerformanceMonitor();
});
