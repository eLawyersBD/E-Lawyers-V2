document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. CURRICULUM ACCORDION LOGIC
    // ==========================================
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const item = this.parentElement;
            const content = this.nextElementSibling;
            
            // Toggle active state
            item.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = '0';
            }
            
            // Collapse other items (optional, but clean)
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.accordion-content').style.maxHeight = '0';
                }
            });
        });
    });

    // ==========================================
    // 2. FAQ ACCORDION LOGIC
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const content = item.querySelector('.faq-content');
        
        header.addEventListener('click', () => {
            item.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = '0';
            }
            
            // Collapse other FAQs
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-content').style.maxHeight = '0';
                }
            });
        });
    });

    // ==========================================
    // 3. PERSISTENT COUNTDOWN TIMER (2 Hours)
    // ==========================================
    const hourEl = document.getElementById('hours');
    const minEl = document.getElementById('minutes');
    const secEl = document.getElementById('seconds');
    
    function initCountdown() {
        const timerKey = 'tax_course_timer_end';
        let endTime = localStorage.getItem(timerKey);
        const now = new Date().getTime();
        
        // If timer doesn't exist or is in the past, set a new 2-hour timer
        if (!endTime || parseInt(endTime) < now) {
            const twoHoursInMs = 2 * 60 * 60 * 1000;
            endTime = now + twoHoursInMs;
            localStorage.setItem(timerKey, endTime.toString());
        }
        
        return parseInt(endTime);
    }
    
    const targetTime = initCountdown();
    
    function updateCountdown() {
        const now = new Date().getTime();
        let distance = targetTime - now;
        
        // Reset timer if countdown ends
        if (distance < 0) {
            const newTarget = now + (2 * 60 * 60 * 1000);
            localStorage.setItem('tax_course_timer_end', newTarget.toString());
            distance = newTarget - now;
        }
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        hourEl.textContent = String(hours).padStart(2, '0');
        minEl.textContent = String(minutes).padStart(2, '0');
        secEl.textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown(); // Run immediately
    setInterval(updateCountdown, 1000);

    // ==========================================
    // 4. STICKY BOTTOM ENROLL BAR
    // ==========================================
    const stickyBar = document.getElementById('stickyEnrollBar');
    const heroSection = document.querySelector('.hero-section');
    
    window.addEventListener('scroll', () => {
        const heroHeight = heroSection.offsetHeight;
        const scrollPos = window.scrollY;
        
        // Show sticky bar when user scrolls past 70% of hero section
        if (scrollPos > (heroHeight * 0.7)) {
            stickyBar.classList.add('visible');
        } else {
            stickyBar.classList.remove('visible');
        }
    });



    // ==========================================
    // 6. WHATSAPP CHAT POPUP CONTROL
    // ==========================================
    const whatsappWidget = document.getElementById('whatsappWidget');
    const whatsappBox = document.getElementById('whatsappBox');
    const toggleWhatsappBtn = document.getElementById('toggleWhatsappBtn');
    const closeWhatsappBox = document.getElementById('closeWhatsappBox');
    
    toggleWhatsappBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        whatsappBox.classList.toggle('visible');
    });
    
    closeWhatsappBox.addEventListener('click', (e) => {
        e.stopPropagation();
        whatsappBox.classList.remove('visible');
    });
    
    // Close WhatsApp box if clicked anywhere else
    document.addEventListener('click', (e) => {
        if (!whatsappWidget.contains(e.target)) {
            whatsappBox.classList.remove('visible');
        }
    });

    // ==========================================
    // 7. CHECKOUT MODAL SYSTEM
    // ==========================================
    const checkoutModal = document.getElementById('checkoutModal');
    const closeCheckoutBtn = document.getElementById('closeCheckoutModal');
    const openCheckoutBtns = document.querySelectorAll('.open-checkout-btn');
    
    const openCheckout = () => {
        checkoutModal.classList.add('visible');
    };
    
    const closeCheckout = () => {
        checkoutModal.classList.remove('visible');
    };
    
    openCheckoutBtns.forEach(btn => {
        btn.addEventListener('click', openCheckout);
    });
    
    closeCheckoutBtn.addEventListener('click', closeCheckout);
    
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            closeCheckout();
        }
    });

    // Handle payment method channel selecting visual toggles & instruction toggling
    const channels = document.querySelectorAll('.channel-option');
    channels.forEach(channel => {
        channel.addEventListener('click', function() {
            // Get channel name
            const channelName = this.getAttribute('data-channel');
            if (!channelName) return;

            // Toggle active classes on options
            channels.forEach(c => c.classList.remove('active'));
            this.classList.add('active');

            // Check radio button
            const radio = this.querySelector('input[type="radio"]');
            if (radio) radio.checked = true;

            // Toggle instructions boxes
            const instBoxes = document.querySelectorAll('.instruction-box');
            instBoxes.forEach(box => {
                box.classList.remove('active');
            });
            const activeBox = document.getElementById(`inst-${channelName}`);
            if (activeBox) activeBox.classList.add('active');

            // Handle transaction ID validation requirement
            const allTrxInputs = document.querySelectorAll('.trx-input');
            allTrxInputs.forEach(input => {
                input.required = false; // Disable all first
            });
            if (activeBox) {
                const activeTrxInput = activeBox.querySelector('.trx-input');
                if (activeTrxInput) activeTrxInput.required = true; // Require active one
            }

            // Hide upload screenshot area if SSLCommerz is selected
            const uploadArea = document.getElementById('screenshotUploadArea');
            if (uploadArea) {
                if (channelName === 'sslcommerz') {
                    uploadArea.style.display = 'none';
                } else {
                    uploadArea.style.display = 'block';
                }
            }
        });
    });

    // ==========================================
    // 8. FILE UPLOAD SCREENSHOT LOGIC
    // ==========================================
    const fileInput = document.getElementById('screenshotFile');
    const fileDropArea = document.getElementById('fileDropArea');
    const fileNamePlaceholder = document.getElementById('fileNamePlaceholder');

    if (fileInput && fileDropArea) {
        fileInput.addEventListener('change', () => {
            if (fileInput.files.length > 0) {
                fileNamePlaceholder.textContent = `Attached: ${fileInput.files[0].name}`;
                fileNamePlaceholder.style.color = 'var(--clr-primary)';
                fileNamePlaceholder.style.fontWeight = '700';
            } else {
                fileNamePlaceholder.textContent = 'No file chosen';
                fileNamePlaceholder.style.color = '';
                fileNamePlaceholder.style.fontWeight = '';
            }
        });

        // Drag events styling overrides
        ['dragenter', 'dragover'].forEach(eventName => {
            fileDropArea.addEventListener(eventName, (e) => {
                e.preventDefault();
                fileDropArea.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            fileDropArea.addEventListener(eventName, (e) => {
                e.preventDefault();
                fileDropArea.classList.remove('dragover');
            }, false);
        });
    }

    // ==========================================
    // 9. COURSE PREVIEW VIDEO MODAL
    // ==========================================
    const videoModal = document.getElementById('videoModal');
    const playBtn = document.getElementById('playBtn');
    const closeVideoBtn = document.getElementById('closeVideoModal');
    
    const openVideo = () => {
        videoModal.classList.add('visible');
    };
    
    const closeVideo = () => {
        videoModal.classList.remove('visible');
    };
    
    if (playBtn) playBtn.addEventListener('click', openVideo);
    if (closeVideoBtn) closeVideoBtn.addEventListener('click', closeVideo);
    
    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeVideo();
            }
        });
    }

    // ==========================================
    // 10. FORM SUBMISSIONS (CLOUDFLARE D1 INTAKE)
    // ==========================================

    const funnelCheckoutForm = document.getElementById('funnelCheckoutForm');
    if (funnelCheckoutForm) {
        funnelCheckoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const selectedRadio = document.querySelector('input[name="checkout_payment_channel"]:checked');
            const paymentMethod = selectedRadio ? selectedRadio.value : 'bkash';
            const formData = new FormData(funnelCheckoutForm);
            const name = (formData.get('full_name') || formData.get('name') || document.getElementById('fullName')?.value || 'Academy Student').toString().trim();
            const email = (formData.get('email') || document.getElementById('email')?.value || '').toString().trim();
            const phone = (formData.get('phone') || document.getElementById('phone')?.value || '').toString().trim();
            const trxId = (formData.get('trx_id') || document.getElementById('trxId')?.value || '').toString().trim();

            try {
                await fetch('/api/requests/intake', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        requestType: 'Academy Enrollment',
                        name: name || 'Academy Student',
                        email: email || undefined,
                        phone: phone || undefined,
                        subject: 'Personal Income Tax e-Return Course Checkout',
                        message: `Checkout submitted via ${paymentMethod}${trxId ? ` (TrxID: ${trxId})` : ''}.`,
                        sourcePage: window.location.href,
                        priority: 'High',
                        extraFields: {
                            paymentMethod,
                            ...(trxId ? { transactionId: trxId } : {})
                        }
                    })
                });
            } catch (err) {
                console.warn('Academy checkout intake warning:', err);
            }

            if (paymentMethod === 'sslcommerz') {
                alert(`🚀 Redirecting you to SSLCommerz Secure Gateway for E-Lawyers Academy payment transaction...`);
            } else {
                alert(`📥 Submitting your offline verification request... We will review your screenshot and Transaction ID.`);
            }

            setTimeout(() => {
                window.location.href = 'success.html';
            }, 800);
        });
    }

});
