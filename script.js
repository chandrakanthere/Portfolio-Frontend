// Portfolio Interactive Features - FIXED ALIGNMENT
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded');
    
    // 1. Theme Toggle - FIXED
    function initThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        console.log('Theme toggle found:', !!themeToggle);
        
        if (!themeToggle) {
            console.error('Theme toggle not found!');
            // Create a fallback button for debugging
            const fallbackBtn = document.createElement('button');
            fallbackBtn.id = 'themeToggle';
            fallbackBtn.innerHTML = '<i class="fas fa-moon"></i><span class="toggle-label">theme</span>';
            document.querySelector('.header-right').appendChild(fallbackBtn);
            return;
        }
        
        const themeIcon = themeToggle.querySelector('i');
        const themeLabel = themeToggle.querySelector('.toggle-label');
        
        // Load saved theme
        let currentTheme = localStorage.getItem('portfolio-theme');
        if (!currentTheme) {
            currentTheme = 'dark';
            localStorage.setItem('portfolio-theme', 'dark');
        }
        
        // Apply theme
        document.documentElement.setAttribute('data-theme', currentTheme);
        
        // Update button
        if (currentTheme === 'light') {
            if (themeIcon) themeIcon.className = 'fas fa-sun';
            if (themeLabel) themeLabel.textContent = 'light_mode';
        } else {
            if (themeIcon) themeIcon.className = 'fas fa-moon';
            if (themeLabel) themeLabel.textContent = 'dark_mode';
        }
        
        // Toggle functionality
        themeToggle.addEventListener('click', function() {
            const current = document.documentElement.getAttribute('data-theme');
            const newTheme = current === 'light' ? 'dark' : 'light';
            
            // Apply new theme
            document.documentElement.setAttribute('data-theme', newTheme);
            
            // Update button
            if (newTheme === 'light') {
                if (themeIcon) themeIcon.className = 'fas fa-sun';
                if (themeLabel) themeLabel.textContent = 'light_mode';
            } else {
                if (themeIcon) themeIcon.className = 'fas fa-moon';
                if (themeLabel) themeLabel.textContent = 'dark_mode';
            }
            
            // Save
            localStorage.setItem('portfolio-theme', newTheme);
            console.log('Theme changed to:', newTheme);
        });
    }
    
    // 2. Mobile Menu - FIXED
    function initMobileMenu() {
        const nav = document.querySelector('.header-nav nav');
        const headerRight = document.querySelector('.header-right');
        
        if (!nav || !headerRight) return;
        
        // Create mobile menu button
        let menuBtn = document.querySelector('.mobile-menu-toggle');
        if (!menuBtn) {
            menuBtn = document.createElement('button');
            menuBtn.className = 'mobile-menu-toggle';
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            menuBtn.setAttribute('aria-label', 'Toggle menu');
            menuBtn.style.cssText = `
                display: none;
                background: none;
                border: none;
                color: var(--text-primary);
                font-size: 1.5rem;
                cursor: pointer;
                padding: 8px;
                width: 44px;
                height: 44px;
                border-radius: 6px;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            `;
            
            // Add to header right
            headerRight.appendChild(menuBtn);
        }
        
        // Show/hide based on screen size
        function updateMenuButton() {
            if (window.innerWidth <= 768) {
                menuBtn.style.display = 'flex';
                nav.style.display = 'none';
            } else {
                menuBtn.style.display = 'none';
                nav.style.display = 'flex';
            }
        }
        
        // Initial update
        updateMenuButton();
        
        // Toggle menu
        menuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            nav.classList.toggle('mobile-open');
            menuBtn.innerHTML = nav.classList.contains('mobile-open') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
            
            // Prevent body scroll
            document.body.style.overflow = nav.classList.contains('mobile-open') ? 'hidden' : '';
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (nav.classList.contains('mobile-open') && 
                !nav.contains(e.target) && 
                !menuBtn.contains(e.target)) {
                nav.classList.remove('mobile-open');
                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = '';
            }
        });
        
        // Close on escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && nav.classList.contains('mobile-open')) {
                nav.classList.remove('mobile-open');
                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = '';
            }
        });
        
        // Close when clicking links
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('mobile-open');
                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = '';
            });
        });
        
        // Update on resize
        window.addEventListener('resize', updateMenuButton);
    }
    
    // 3. Other functions (same as before)
    function initTypewriter() {
        const typewriter = document.getElementById('typewriter');
        if (!typewriter) return;
        
        const texts = ['./init_portfolio.sh', 'npm start dev_career', 'git push origin success', 'node build_future.js'];
        let textIndex = 0, charIndex = 0, isDeleting = false, typingSpeed = 100;
        
        function typeEffect() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typewriter.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typewriter.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typingSpeed = 1500;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500;
            }
            
            setTimeout(typeEffect, typingSpeed);
        }
        
        setTimeout(typeEffect, 4200);
    }
    
    // Initialize everything
    function initAll() {
        initThemeToggle();
        initMobileMenu();
        initTypewriter();
        
        // Remove glitch overlay
        setTimeout(() => {
            const glitch = document.getElementById('glitchOverlay');
            if (glitch) {
                glitch.style.opacity = '0';
                setTimeout(() => glitch.style.display = 'none', 500);
            }
        }, 4000);
        
        console.log('All features initialized!');
    }
    
    // Start
    initAll();
});