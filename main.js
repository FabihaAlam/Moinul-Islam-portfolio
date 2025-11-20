// Main JavaScript functionality for Moinul Islam Portfolio
class PortfolioApp {
    constructor() {
        this.backendUrl = 'backend.php';
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupParticleSystem();
        this.setupSkillChart();
        this.setupTypewriter();
        this.setupNavigation();
        this.setupHoverEffects();
        this.setupContactForms();
        this.setupCVButton();
        this.setupSocialLinks();
    }

    // Scroll animations with staggered reveals
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const delay = element.dataset.delay || 0;
                    
                    setTimeout(() => {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }, delay);
                }
            });
        }, observerOptions);

        // Observe all animated elements
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // Particle system for hero background
    setupParticleSystem() {
        if (typeof p5 !== 'undefined' && document.getElementById('particle-canvas')) {
            new p5((p) => {
                let particles = [];
                let connections = [];

                p.setup = () => {
                    const canvas = p.createCanvas(window.innerWidth, window.innerHeight);
                    canvas.parent('particle-canvas');
                    
                    // Create particles
                    for (let i = 0; i < 80; i++) {
                        particles.push({
                            x: p.random(p.width),
                            y: p.random(p.height),
                            vx: p.random(-0.5, 0.5),
                            vy: p.random(-0.5, 0.5),
                            size: p.random(2, 4)
                        });
                    }
                };

                p.draw = () => {
                    p.clear();
                    
                    // Update and draw particles
                    particles.forEach(particle => {
                        particle.x += particle.vx;
                        particle.y += particle.vy;
                        
                        // Wrap around edges
                        if (particle.x < 0) particle.x = p.width;
                        if (particle.x > p.width) particle.x = 0;
                        if (particle.y < 0) particle.y = p.height;
                        if (particle.y > p.height) particle.y = 0;
                        
                        // Draw particle
                        p.fill(0, 212, 255, 150);
                        p.noStroke();
                        p.ellipse(particle.x, particle.y, particle.size);
                    });
                    
                    // Draw connections
                    p.stroke(0, 212, 255, 50);
                    p.strokeWeight(1);
                    for (let i = 0; i < particles.length; i++) {
                        for (let j = i + 1; j < particles.length; j++) {
                            const dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                            if (dist < 100) {
                                p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                            }
                        }
                    }
                };

                p.windowResized = () => {
                    p.resizeCanvas(window.innerWidth, window.innerHeight);
                };
            });
        }
    }

    // Interactive skill radar chart
    setupSkillChart() {
        if (typeof echarts !== 'undefined' && document.getElementById('skill-chart')) {
            const chartDom = document.getElementById('skill-chart');
            const myChart = echarts.init(chartDom);

            const option = {
                backgroundColor: 'transparent',
                radar: {
                    indicator: [
                        { name: 'Power Systems', max: 100 },
                        { name: 'Automation', max: 100 },
                        { name: 'CAD Design', max: 100 },
                        { name: 'IoT Systems', max: 100 },
                        { name: 'Embedded Systems', max: 100 },
                        { name: 'Project Management', max: 100 }
                    ],
                    shape: 'polygon',
                    splitNumber: 4,
                    axisName: {
                        color: '#e8e9ea',
                        fontSize: 14,
                        fontWeight: 'bold'
                    },
                    splitLine: {
                        lineStyle: {
                            color: '#00d4ff',
                            opacity: 0.3
                        }
                    },
                    splitArea: {
                        show: false
                    },
                    axisLine: {
                        lineStyle: {
                            color: '#00d4ff',
                            opacity: 0.5
                        }
                    }
                },
                series: [{
                    name: 'Skills',
                    type: 'radar',
                    data: [{
                        value: [90, 85, 88, 82, 80, 87],
                        name: 'Technical Skills',
                        areaStyle: {
                            color: 'rgba(0, 212, 255, 0.2)'
                        },
                        lineStyle: {
                            color: '#00d4ff',
                            width: 3
                        },
                        itemStyle: {
                            color: '#b87333',
                            borderColor: '#00d4ff',
                            borderWidth: 2
                        }
                    }],
                    animationDuration: 2000,
                    animationEasing: 'cubicOut'
                }]
            };

            myChart.setOption(option);

            // Handle window resize
            window.addEventListener('resize', () => {
                myChart.resize();
            });

            // Add click interaction
            myChart.on('click', (params) => {
                if (params.componentType === 'series') {
                    this.showSkillDetails(params.name);
                }
            });
        }
    }

    // Typewriter effect for hero text
    setupTypewriter() {
        if (typeof Typed !== 'undefined' && document.getElementById('typed-text')) {
            new Typed('#typed-text', {
                strings: [
                    'Electrical Engineer',
                    'Power Systems Expert',
                    'Automation Specialist',
                    'IoT Developer',
                    'Project Manager'
                ],
                typeSpeed: 80,
                backSpeed: 50,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }
    }

    // Smooth navigation and scroll effects
    setupNavigation() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Navigation background on scroll
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }

    // Hover effects for interactive elements
    setupHoverEffects() {
        // Card hover effects
        document.querySelectorAll('.hover-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                anime({
                    targets: card,
                    scale: 1.05,
                    rotateY: 5,
                    duration: 300,
                    easing: 'easeOutCubic'
                });
            });

            card.addEventListener('mouseleave', () => {
                anime({
                    targets: card,
                    scale: 1,
                    rotateY: 0,
                    duration: 300,
                    easing: 'easeOutCubic'
                });
            });
        });

        // Button hover effects
        document.querySelectorAll('.hover-button').forEach(button => {
            button.addEventListener('mouseenter', () => {
                anime({
                    targets: button,
                    scale: 1.1,
                    duration: 200,
                    easing: 'easeOutCubic'
                });
            });

            button.addEventListener('mouseleave', () => {
                anime({
                    targets: button,
                    scale: 1,
                    duration: 200,
                    easing: 'easeOutCubic'
                });
            });
        });
    }

    // Show skill details modal
    showSkillDetails(skillName) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-gray-800 p-8 rounded-lg max-w-md mx-4">
                <h3 class="text-2xl font-bold text-white mb-4">${skillName}</h3>
                <p class="text-gray-300 mb-6">Detailed information about this skill and related projects.</p>
                <button onclick="this.parentElement.parentElement.remove()" 
                        class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded">
                    Close
                </button>
            </div>
        `;
        document.body.appendChild(modal);
    }

    // Form validation
    validateForm(formId) {
        const form = document.getElementById(formId);
        if (!form) return false;

        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('border-red-500');
                isValid = false;
            } else {
                input.classList.remove('border-red-500');
            }
        });

        return isValid;
    }

    // Show success message
    showSuccessMessage(message) {
        const toast = document.createElement('div');
        toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg z-50';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});

// Service configurator functionality
class ServiceConfigurator {
    constructor() {
        this.services = {
            'generator': { basePrice: 1500, name: 'Generator Repair' },
            'transformer': { basePrice: 2000, name: 'Transformer Service' },
            'control-panel': { basePrice: 1800, name: 'Control Panel' },
            'household': { basePrice: 800, name: 'Household Wiring' },
            'industrial': { basePrice: 3000, name: 'Industrial Automation' }
        };
        this.init();
    }

    init() {
        this.setupServiceSelector();
        this.setupQuoteCalculator();
    }

    setupServiceSelector() {
        const selector = document.getElementById('service-selector');
        if (selector) {
            selector.addEventListener('change', (e) => {
                this.updateQuote(e.target.value);
            });
        }
    }

    setupQuoteCalculator() {
        const form = document.getElementById('quote-form');
        if (form) {
            form.addEventListener('input', () => {
                this.calculateQuote();
            });
        }
    }

    updateQuote(serviceType) {
        const quoteDisplay = document.getElementById('quote-display');
        if (quoteDisplay && this.services[serviceType]) {
            const service = this.services[serviceType];
            quoteDisplay.innerHTML = `
                <div class="bg-gray-800 p-4 rounded-lg">
                    <h4 class="text-white font-bold">${service.name}</h4>
                    <p class="text-gray-300">Base Price: ৳${service.basePrice}</p>
                    <p class="text-sm text-gray-400">*Final price may vary based on complexity</p>
                </div>
            `;
        }
    }

    calculateQuote() {
        // Implementation for detailed quote calculation
        console.log('Calculating quote...');
    }
}

// Timeline functionality for portfolio page
class ProjectTimeline {
    constructor() {
        this.projects = [
            {
                year: '2024',
                title: 'Assistant Engineer - Akij Glass',
                description: 'Sub-station erection and power generation systems',
                category: 'power'
            },
            {
                year: '2023',
                title: 'Engineering Intern - Akij Ceramics',
                description: 'Substation operation and maintenance',
                category: 'power'
            },
            {
                year: '2022',
                title: 'IoT Medical Waste Management',
                description: 'Designed IoT-based medical waste management system',
                category: 'iot'
            }
        ];
        this.init();
    }

    init() {
        this.setupFilterButtons();
        this.renderTimeline();
    }

    setupFilterButtons() {
        const filters = document.querySelectorAll('.filter-btn');
        filters.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.dataset.filter;
                this.filterProjects(filter);
                
                // Update active button
                filters.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }

    filterProjects(category) {
        const filteredProjects = category === 'all' 
            ? this.projects 
            : this.projects.filter(p => p.category === category);
        
        this.renderTimeline(filteredProjects);
    }

    renderTimeline(projects = this.projects) {
        const container = document.getElementById('timeline-container');
        if (!container) return;

        container.innerHTML = projects.map(project => `
            <div class="timeline-item bg-gray-800 p-6 rounded-lg hover-card cursor-pointer">
                <div class="text-blue-400 font-bold text-lg">${project.year}</div>
                <h3 class="text-white text-xl font-bold mt-2">${project.title}</h3>
                <p class="text-gray-300 mt-2">${project.description}</p>
            </div>
        `).join('');
    }
}

// Backend functionality for form submissions
class BackendManager {
    constructor(backendUrl) {
        this.backendUrl = backendUrl;
        this.init();
    }

    init() {
        this.setupContactForms();
        this.setupServiceForms();
    }

    setupContactForms() {
        const forms = document.querySelectorAll('.contact-form');
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitContactForm(form);
            });
        });
    }

    setupServiceForms() {
        const forms = document.querySelectorAll('.service-form');
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitServiceForm(form);
            });
        });
    }

    async submitContactForm(form) {
        const formData = new FormData(form);
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        try {
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            const response = await fetch(`${this.backendUrl}?action=contact`, {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                this.showSuccessMessage(result.message);
                form.reset();
            } else {
                this.showErrorMessage(result.error || 'Failed to send message');
            }
        } catch (error) {
            this.showErrorMessage('Network error. Please try again.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    async submitServiceForm(form) {
        const formData = new FormData(form);
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        try {
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;

            const response = await fetch(`${this.backendUrl}?action=service`, {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                this.showSuccessMessage(result.message);
                form.reset();
            } else {
                this.showErrorMessage(result.error || 'Failed to submit request');
            }
        } catch (error) {
            this.showErrorMessage('Network error. Please try again.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    showSuccessMessage(message) {
        const toast = document.createElement('div');
        toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg z-50 max-w-sm';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 5000);
    }

    showErrorMessage(message) {
        const toast = document.createElement('div');
        toast.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg z-50 max-w-sm';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

// CV Download functionality
class CVManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupCVButton();
    }

    setupCVButton() {
        const cvButton = document.getElementById('cv-download');
        if (cvButton) {
            cvButton.addEventListener('click', () => {
                this.downloadCV();
            });
        }
    }

    downloadCV() {
        // Track CV download
        this.trackDownload();
        
        // Show download notification
        const toast = document.createElement('div');
        toast.className = 'fixed top-4 right-4 bg-blue-500 text-white px-6 py-3 rounded-lg z-50 max-w-sm';
        toast.textContent = 'CV download started! Good luck with your applications.';
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);

        // Redirect to CV file
        window.open('resources/MOINUL_ISLAM_CV.pdf', '_blank');
    }

    trackDownload() {
        // Optional: Track CV downloads for analytics
        fetch('/api/track-download', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                type: 'cv_download',
                timestamp: new Date().toISOString(),
                ip_address: 'user_ip' // This would be server-side
            })
        }).catch(err => {
            // Silently fail for tracking
        });
    }
}

// Social Media Integration
class SocialManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupSocialLinks();
        this.setupSocialShare();
    }

    setupSocialLinks() {
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.openSocialLink(link.href);
            });
        });
    }

    openSocialLink(url) {
        // Open in new window with proper sizing
        const width = 600;
        const height = 400;
        const left = (window.innerWidth - width) / 2;
        const top = (window.innerHeight - height) / 2;
        
        window.open(url, 'social', `width=${width},height=${height},left=${left},top=${top}`);
    }

    setupSocialShare() {
        const shareButtons = document.querySelectorAll('.share-button');
        shareButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.sharePortfolio();
            });
        });
    }

    sharePortfolio() {
        if (navigator.share) {
            navigator.share({
                title: 'Moinul Islam - Electrical Engineer Portfolio',
                text: 'Check out this amazing electrical engineering portfolio!',
                url: window.location.href
            });
        } else {
            // Fallback for browsers without native sharing
            const url = window.location.href;
            const text = 'Check out Moinul Islam\'s electrical engineering portfolio!';
            
            // Copy to clipboard
            navigator.clipboard.writeText(`${text} ${url}`).then(() => {
                this.showSuccessMessage('Portfolio link copied to clipboard!');
            });
        }
    }

    showSuccessMessage(message) {
        const toast = document.createElement('div');
        toast.className = 'fixed top-4 right-4 bg-blue-500 text-white px-6 py-3 rounded-lg z-50 max-w-sm';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
    
    // Initialize backend manager if backend URL is available
    if (typeof backendUrl !== 'undefined') {
        new BackendManager(backendUrl);
    }
    
    new CVManager();
    new SocialManager();
});