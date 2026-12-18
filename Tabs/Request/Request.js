/* Request Page — JavaScript */
document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('site-header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 10);
        }, { passive: true });
    }

    const form = document.getElementById('request-form');
    const formGrid = document.querySelector('.form-grid');
    const successMsg = document.getElementById('success-message');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const domain = document.getElementById('domain').options[document.getElementById('domain').selectedIndex].text;
            const requestType = document.getElementById('request-type').options[document.getElementById('request-type').selectedIndex].text;
            const details = document.getElementById('details').value.trim();
            const timeline = document.getElementById('timeline').value.trim();

            // Format message for WhatsApp
            let rawMessage = `*New Custom Project Request*\n\n`;
            rawMessage += `*Name:* ${name}\n`;
            rawMessage += `*Email:* ${email}\n`;
            if (phone) rawMessage += `*Phone:* ${phone}\n`;
            rawMessage += `*Domain:* ${domain}\n`;
            rawMessage += `*Request Type:* ${requestType}\n`;
            if (timeline) rawMessage += `*Timeline:* ${timeline}\n`;
            rawMessage += `\n*Project Details:*\n${details}`;

            const whatsappNumber = "919014971034";
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(rawMessage)}`;

            // Update button UX
            const btn = form.querySelector('.submit-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Redirecting to WhatsApp...';
            btn.disabled = true;

            setTimeout(() => {
                window.open(whatsappURL, '_blank');
                formGrid.style.display = 'none';
                btn.style.display = 'none';
                successMsg.classList.add('show');
            }, 800);
        });
    }
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            mainNav.classList.toggle('active');
            mainNav.classList.toggle('show');
        });
        document.addEventListener('click', (e) => {
            if (mainNav.classList.contains('active') || mainNav.classList.contains('show')) {
                if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                    mainNav.classList.remove('active', 'show');
                }
            }
        });
    }

});


// --- Hover Flow Pill Logic ---
document.addEventListener("DOMContentLoaded", () => {
    const mainNavUlList = document.querySelectorAll('.main-nav ul');
    mainNavUlList.forEach(mainNavUl => {
        if (mainNavUl.querySelector('.hover-pill')) return; 

        const pill = document.createElement('li');
        pill.className = 'hover-pill';
        mainNavUl.appendChild(pill);

        const navLinks = mainNavUl.querySelectorAll('li a');
        const activeLink = mainNavUl.querySelector('a.nav-active');

        function setPillTo(element, instant = false) {
            if (!element || window.innerWidth <= 960 || element.offsetWidth === 0) {
                pill.style.opacity = '0';
                return;
            }
            const isHidden = pill.style.opacity !== '1';
            requestAnimationFrame(() => {
                if (instant || isHidden) {
                    pill.style.transition = 'none';
                }
                pill.style.width = `${element.offsetWidth}px`;
                pill.style.height = `${element.offsetHeight}px`;
                pill.style.left = `${element.offsetLeft}px`;
                pill.style.top = `${element.offsetTop}px`;
                if (instant || isHidden) {
                    pill.offsetWidth;
                    pill.style.transition = '';
                }
                pill.style.opacity = '1';
            });
        }

        navLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                setPillTo(this.parentElement);
            });
            link.addEventListener('touchstart', function() {
                setPillTo(this.parentElement);
            }, {passive: true});
        });

        mainNavUl.addEventListener('mouseleave', () => {
            if (activeLink) {
                setPillTo(activeLink.parentElement);
            } else {
                pill.style.opacity = '0';
            }
        });

        if (activeLink && activeLink.offsetWidth > 0) {
            setPillTo(activeLink.parentElement, true);
        }
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                if (activeLink && activeLink.offsetWidth > 0) {
                    setPillTo(activeLink.parentElement, true);
                }
            });
        }

        window.addEventListener('resize', () => {
            if (activeLink && activeLink.offsetWidth > 0) {
                setPillTo(activeLink.parentElement, true);
            } else {
                pill.style.opacity = '0';
            }
        });
        
        document.addEventListener('click', (e) => {
            const toggle = e.target.closest('.mobile-menu-btn');
            if (toggle) {
                setTimeout(() => {
                    if (activeLink && activeLink.offsetWidth > 0) {
                        setPillTo(activeLink.parentElement);
                    }
                }, 100);
            }
        });
    });
});

// Dynamic Scroll Gradient Listener
function syncScrollGradient() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;
    const progress = Math.min(Math.max(scrollHeight > 0 ? scrollTop / scrollHeight : 0, 0), 1);
    document.documentElement.style.setProperty('--scroll-p', progress.toFixed(4));
}
window.addEventListener('scroll', syncScrollGradient, { passive: true });
window.addEventListener('resize', syncScrollGradient, { passive: true });
document.addEventListener('DOMContentLoaded', syncScrollGradient);
syncScrollGradient();
