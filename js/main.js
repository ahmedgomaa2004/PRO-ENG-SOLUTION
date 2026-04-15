document.addEventListener('DOMContentLoaded', () => {
    // 1. Active Link Highlight
    const currentUrl = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href').replace('./', '');
        
        if (currentUrl.endsWith(linkHref) || (currentUrl.endsWith('/') && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });

    if(currentUrl.endsWith('/') && navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 3. Scroll Animations (IntersectionObserver)
    const reveals = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealOnScroll = new IntersectionObserver(function(
        entries,
        observer
    ) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // 4. Quote Form Logic (3 Steps)
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
        let currentStep = 1;
        const steps = [
            document.getElementById('step-1'),
            document.getElementById('step-2'),
            document.getElementById('step-3')
        ];
        const progressSteps = document.querySelectorAll('.progress-step');
        const progressFill = document.querySelector('.progress-line-fill');
        
        // Buttons
        const nextBtn1 = document.getElementById('next-1');
        const nextBtn2 = document.getElementById('next-2');
        const prevBtn2 = document.getElementById('prev-2');
        const prevBtn3 = document.getElementById('prev-3');

        function updateUI() {
            // Steps visibility
            steps.forEach((step, index) => {
                if (index + 1 === currentStep) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });

            // Progress Bar
            progressSteps.forEach((pStep, index) => {
                pStep.classList.remove('active', 'completed');
                if (index + 1 === currentStep) {
                    pStep.classList.add('active');
                } else if (index + 1 < currentStep) {
                    pStep.classList.add('completed');
                }
            });

            if(currentStep === 1) progressFill.style.width = '0%';
            if(currentStep === 2) progressFill.style.width = '50%';
            if(currentStep === 3) progressFill.style.width = '100%';
        }

        function collectData() {
            // Step 1
            document.getElementById('sum-name').textContent = document.getElementById('full_name').value || '-';
            document.getElementById('sum-phone').textContent = document.getElementById('phone').value || '-';
            
            const contactMethod = document.querySelector('input[name="contact_method"]:checked');
            document.getElementById('sum-contact').textContent = contactMethod ? contactMethod.closest('.radio-card').textContent.trim() : '-';

            // Step 2
            const projType = document.querySelector('input[name="project_type"]:checked');
            document.getElementById('sum-type').textContent = projType ? projType.closest('.radio-card').textContent.trim() : '-';
            document.getElementById('sum-location').textContent = document.getElementById('location').value || '-';
            document.getElementById('sum-area').textContent = document.getElementById('area').value || '-';
        }

        if (nextBtn1) {
            nextBtn1.addEventListener('click', () => {
                if(!document.getElementById('full_name').value || !document.getElementById('email').value || !document.getElementById('phone').value) {
                    alert('الرجاء إدخال الحقول المطلوبة (*)');
                    return;
                }
                currentStep = 2;
                updateUI();
            });
        }

        if (nextBtn2) {
            nextBtn2.addEventListener('click', () => {
                const projType = document.querySelector('input[name="project_type"]:checked');
                if(!document.getElementById('location').value || !document.getElementById('area').value || !projType) {
                    alert('الرجاء تعبئة نوع المشروع، والموقع، والمساحة');
                    return;
                }
                collectData();
                currentStep = 3;
                updateUI();
            });
        }

        if (prevBtn2) {
            prevBtn2.addEventListener('click', () => {
                currentStep = 1;
                updateUI();
            });
        }

        if (prevBtn3) {
            prevBtn3.addEventListener('click', () => {
                currentStep = 2;
                updateUI();
            });
        }

        // Handle Radio Cards visually
        const radioCards = document.querySelectorAll('.radio-card');
        radioCards.forEach(card => {
            card.addEventListener('click', function(e) {
                const input = this.querySelector('input');
                const groupName = input.getAttribute('name');
                document.querySelectorAll(`.radio-card input[name="${groupName}"]`).forEach(inp => {
                    inp.closest('.radio-card').classList.remove('selected');
                });
                this.classList.add('selected');
                input.checked = true;
            });
        });

        // Submit form
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            quoteForm.innerHTML = `
                <div class="text-center py-section reveal active">
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 2rem;">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    <h2 class="section-title">شكراً لك! تم استلام طلبك بنجاح</h2>
                    <p class="text-white-dim">سيتواصل معك فريقنا خلال 24 ساعة</p>
                    <a href="./index.html" class="btn btn-outline mt-3">العودة للرئيسية</a>
                </div>
            `;
        });
    }

    // 5. Contact Form Mock
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا.');
            contactForm.reset();
        });
    }
});
