// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const heroGetQuote = document.getElementById('heroGetQuote');
const heroLearnMore = document.getElementById('heroLearnMore');
const ctaGetStarted = document.getElementById('ctaGetStarted');
const ctaContact = document.getElementById('ctaContact');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const insuranceDetailsModal = document.getElementById('insuranceDetailsModal');
const quoteModal = document.getElementById('quoteModal');
const quoteResultsModal = document.getElementById('quoteResultsModal');
const paymentModal = document.getElementById('paymentModal');
const closeButtons = document.querySelectorAll('.close');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const quoteForm = document.getElementById('quoteForm');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');
const planDetailsBtns = document.querySelectorAll('.plan-details-btn');
const toast = document.getElementById('toast');
const toastClose = document.querySelector('.toast-close');
const mobileMenu = document.querySelector('.mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const userMenu = document.getElementById('userMenu');
const authButtons = document.querySelector('.auth-buttons');
const userName = document.getElementById('userName');
const dashboardLink = document.getElementById('dashboardLink');
const logoutBtn = document.getElementById('logoutBtn');

// CAPTCHA Elements
const loginCaptchaCode = document.getElementById('loginCaptchaCode');
const loginCaptchaRefresh = document.getElementById('loginCaptchaRefresh');
const signupCaptchaCode = document.getElementById('signupCaptchaCode');
const signupCaptchaRefresh = document.getElementById('signupCaptchaRefresh');

// User Data
let currentUser = null;
let currentQuoteData = null;

// Insurance Data
const insuranceData = {
    auto: {
        title: "Auto Insurance",
        icon: "fas fa-car",
        description: "Complete protection for your vehicle with 24/7 roadside assistance.",
        fullDescription: "Our auto insurance policies provide comprehensive protection for your vehicle, giving you peace of mind on the road. Whether you're driving to work, running errands, or taking a road trip, we've got you covered with our extensive network of service providers and quick claims processing.",
        coverages: [
            "Collision & Comprehensive Coverage",
            "Liability Protection up to $500,000",
            "24/7 Roadside Assistance",
            "Rental Car Coverage",
            "Uninsured/Underinsured Motorist",
            "Medical Payments Coverage"
        ],
        pricing: [
            { plan: "Basic", price: "$45/month", coverage: "Liability only", actualPrice: 45 },
            { plan: "Standard", price: "$65/month", coverage: "Liability + Collision", actualPrice: 65 },
            { plan: "Premium", price: "$85/month", coverage: "Full coverage with roadside assistance", actualPrice: 85 }
        ],
        benefits: [
            "24/7 claims service with average 2-day processing",
            "Flexible payment options including monthly installments",
            "Multi-car discounts up to 25%",
            "Safe driver discounts and telematics options",
            "Easy policy management through our mobile app",
            "Nationwide network of repair shops"
        ]
    },
    home: {
        title: "Home Insurance",
        icon: "fas fa-home",
        description: "Secure your home and belongings against unexpected events.",
        fullDescription: "Your home is one of your most valuable assets. Our home insurance policies provide comprehensive protection for your property and belongings, giving you peace of mind against unexpected events like fire, theft, and natural disasters. We offer customizable coverage options to match your specific needs.",
        coverages: [
            "Dwelling Coverage for structure repair/replacement",
            "Personal Property Coverage up to policy limits",
            "Personal Liability Protection up to $1,000,000",
            "Additional Living Expenses during repairs",
            "Other Structures (garages, sheds, fences)",
            "Medical Payments for minor injuries on property"
        ],
        pricing: [
            { plan: "Basic", price: "$60/month", coverage: "Essential coverage for structure and liability", actualPrice: 60 },
            { plan: "Standard", price: "$85/month", coverage: "Enhanced coverage with personal property", actualPrice: 85 },
            { plan: "Premium", price: "$110/month", coverage: "Comprehensive coverage with high limits", actualPrice: 110 }
        ],
        benefits: [
            "Fast claims processing with dedicated adjusters",
            "Replacement cost coverage available",
            "Discounts for security systems and fire alarms",
            "Bundle discounts with auto insurance up to 20%",
            "Dedicated claims support 24/7",
            "Flexible deductible options"
        ]
    },
    health: {
        title: "Health Insurance",
        icon: "fas fa-heartbeat",
        description: "Comprehensive healthcare coverage for you and your family.",
        fullDescription: "Your health is your most important asset. Our health insurance plans provide comprehensive coverage for medical expenses, ensuring you and your family have access to quality healthcare when you need it most. With extensive provider networks and flexible plan options, we make quality healthcare affordable and accessible.",
        coverages: [
            "Hospitalization including room and surgery",
            "Doctor Visits for primary and specialist care",
            "Prescription Drugs with tiered copayments",
            "Emergency Services and ambulance",
            "Preventive Care including annual checkups",
            "Mental Health Services and counseling"
        ],
        pricing: [
            { plan: "Bronze", price: "$85/month", coverage: "Essential health benefits with higher out-of-pocket", actualPrice: 85 },
            { plan: "Silver", price: "$120/month", coverage: "Moderate coverage with balanced costs", actualPrice: 120 },
            { plan: "Gold", price: "$160/month", coverage: "Comprehensive coverage with lower out-of-pocket", actualPrice: 160 }
        ],
        benefits: [
            "Large network of 50,000+ healthcare providers",
            "Telemedicine services available 24/7",
            "Wellness program discounts and rewards",
            "Prescription mail-order options with savings",
            "24/7 nurse helpline for medical questions",
            "No referrals needed for specialist visits"
        ]
    },
    life: {
        title: "Life Insurance",
        icon: "fas fa-user-friends",
        description: "Secure your family's financial future with reliable coverage.",
        fullDescription: "Life insurance provides financial protection for your loved ones in the event of your passing. Our life insurance policies help ensure your family's financial security and can cover expenses like mortgages, education costs, and daily living expenses. We offer both term and permanent life insurance options to meet your specific needs.",
        coverages: [
            "Term Life Insurance (10, 20, 30 years)",
            "Whole Life Insurance with cash value",
            "Accidental Death Benefit riders",
            "Critical Illness riders for lump sum payments",
            "Waiver of Premium for disability",
            "Child Protection riders for dependents"
        ],
        pricing: [
            { plan: "Term 20", price: "$30/month", coverage: "$250,000 coverage for 20 years", actualPrice: 30 },
            { plan: "Term 30", price: "$45/month", coverage: "$250,000 coverage for 30 years", actualPrice: 45 },
            { plan: "Whole Life", price: "$100/month", coverage: "$100,000 permanent coverage with cash value", actualPrice: 100 }
        ],
        benefits: [
            "Flexible payment options including annual",
            "Cash value accumulation with whole life policies",
            "Convertible term policies without medical exam",
            "No medical exam options for qualified applicants",
            "Living benefits for critical illness diagnosis",
            "Policy loan options available"
        ]
    },
    travel: {
        title: "Travel Insurance",
        icon: "fas fa-plane",
        description: "Travel with confidence knowing you're protected worldwide.",
        fullDescription: "Whether you're traveling for business or pleasure, our travel insurance provides comprehensive protection against unexpected events that could disrupt your plans. From trip cancellations to medical emergencies abroad, we've got you covered with 24/7 global assistance.",
        coverages: [
            "Trip Cancellation and Interruption",
            "Emergency Medical and Dental Coverage",
            "Lost, Stolen, or Delayed Luggage",
            "Emergency Evacuation and Repatriation",
            "Travel Delay and Missed Connection",
            "24/7 Worldwide Travel Assistance"
        ],
        pricing: [
            { plan: "Single Trip", price: "$15/trip", coverage: "Basic coverage for one trip", actualPrice: 15 },
            { plan: "Annual Multi-Trip", price: "$120/year", coverage: "Coverage for all trips in a year", actualPrice: 120 },
            { plan: "Family Plan", price: "$200/year", coverage: "Coverage for entire family", actualPrice: 200 }
        ],
        benefits: [
            "24/7 global emergency assistance",
            "Coverage for pre-existing conditions available",
            "Adventure sports coverage options",
            "Cancel for any reason upgrade available",
            "Digital policy documents accessible anywhere",
            "Quick claims processing within 48 hours"
        ]
    },
    business: {
        title: "Business Insurance",
        icon: "fas fa-briefcase",
        description: "Protect your business assets and ensure continuity.",
        fullDescription: "Your business represents years of hard work and investment. Our business insurance solutions protect your company from various risks, including property damage, liability claims, and business interruptions. We offer customized coverage options for businesses of all sizes across different industries.",
        coverages: [
            "Commercial Property Insurance",
            "General Liability Coverage",
            "Business Interruption Insurance",
            "Professional Liability (Errors & Omissions)",
            "Workers' Compensation",
            "Commercial Auto Insurance"
        ],
        pricing: [
            { plan: "Startup", price: "$99/month", coverage: "Essential coverage for small businesses", actualPrice: 99 },
            { plan: "Growth", price: "$199/month", coverage: "Enhanced coverage for growing businesses", actualPrice: 199 },
            { plan: "Enterprise", price: "$399/month", coverage: "Comprehensive coverage for established businesses", actualPrice: 399 }
        ],
        benefits: [
            "Customized coverage for your industry",
            "Risk management consulting services",
            "Cyber liability coverage options",
            "Employment practices liability",
            "Quick claims processing with dedicated support",
            "Industry-specific risk assessment"
        ]
    }
};

// Generate CAPTCHA code
function generateCaptcha() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

// Initialize CAPTCHA codes
let loginCaptchaValue = generateCaptcha();
let signupCaptchaValue = generateCaptcha();

loginCaptchaCode.textContent = loginCaptchaValue;
signupCaptchaCode.textContent = signupCaptchaValue;

// Modal Functions
function openModal(modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function closeAllModals() {
    closeModal(loginModal);
    closeModal(signupModal);
    closeModal(insuranceDetailsModal);
    closeModal(quoteModal);
    closeModal(quoteResultsModal);
    closeModal(paymentModal);
}

function showToast(message, isError = false) {
    const toastMessage = document.querySelector('.toast-message');
    const toastIcon = document.querySelector('.toast-icon');
    
    toastMessage.textContent = message;
    
    if (isError) {
        toast.style.backgroundColor = '#e74c3c';
        toast.classList.add('error');
        toastIcon.className = 'fas fa-exclamation-circle toast-icon';
    } else {
        toast.style.backgroundColor = '#2ecc71';
        toast.classList.remove('error');
        toastIcon.className = 'fas fa-check-circle toast-icon';
    }
    
    toast.style.display = 'block';
    
    setTimeout(() => {
        toast.style.display = 'none';
    }, 5000);
}

// User Authentication Functions
function loginUser(userData) {
    currentUser = userData;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUIForLoggedInUser();
    showToast(`Welcome back, ${userData.name}!`);
    closeModal(loginModal);
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUIForLoggedOutUser();
    showToast('You have been logged out successfully.');
}

function updateUIForLoggedInUser() {
    authButtons.style.display = 'none';
    userMenu.style.display = 'block';
    userName.textContent = currentUser.name;
}

function updateUIForLoggedOutUser() {
    authButtons.style.display = 'flex';
    userMenu.style.display = 'none';
}

// Check if user is already logged in
function checkLoginStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
}

// Form validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^\d{10,}$/;
    const cleanPhone = phone.replace(/\D/g, '');
    return phoneRegex.test(cleanPhone);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateCaptcha(input, expected) {
    return input === expected;
}

function clearFormErrors(formId) {
    const form = document.getElementById(formId);
    form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });
}

// Login Form Validation
function validateLoginForm() {
    let isValid = true;
    clearFormErrors('loginForm');
    
    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');
    const captcha = document.getElementById('loginCaptcha');
    
    if (!validateEmail(email.value)) {
        document.getElementById('loginEmailError').textContent = 'Please enter a valid email address';
        email.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (!validatePassword(password.value)) {
        document.getElementById('loginPasswordError').textContent = 'Password must be at least 6 characters';
        password.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (!validateCaptcha(captcha.value, loginCaptchaValue)) {
        document.getElementById('loginCaptchaError').textContent = 'Please enter the correct CAPTCHA code';
        captcha.parentElement.classList.add('error');
        isValid = false;
    }
    
    return isValid;
}

// Signup Form Validation
function validateSignupForm() {
    let isValid = true;
    clearFormErrors('signupForm');
    
    const name = document.getElementById('signupName');
    const email = document.getElementById('signupEmail');
    const phone = document.getElementById('signupPhone');
    const password = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('signupConfirmPassword');
    const captcha = document.getElementById('signupCaptcha');
    const terms = document.querySelector('#signupForm input[type="checkbox"]');
    
    if (name.value.trim() === '') {
        document.getElementById('signupNameError').textContent = 'Full name is required';
        name.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (!validateEmail(email.value)) {
        document.getElementById('signupEmailError').textContent = 'Please enter a valid email address';
        email.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (!validatePhone(phone.value)) {
        document.getElementById('signupPhoneError').textContent = 'Please enter a valid phone number (at least 10 digits)';
        phone.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (!validatePassword(password.value)) {
        document.getElementById('signupPasswordError').textContent = 'Password must be at least 6 characters';
        password.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (password.value !== confirmPassword.value) {
        document.getElementById('signupConfirmPasswordError').textContent = 'Passwords do not match';
        confirmPassword.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (!validateCaptcha(captcha.value, signupCaptchaValue)) {
        document.getElementById('signupCaptchaError').textContent = 'Please enter the correct CAPTCHA code';
        captcha.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (!terms.checked) {
        showToast('You must agree to the Terms & Conditions', true);
        isValid = false;
    }
    
    return isValid;
}

// Quote Form Validation
function validateQuoteForm() {
    let isValid = true;
    clearFormErrors('quoteForm');
    
    const name = document.getElementById('quoteName');
    const email = document.getElementById('quoteEmail');
    const phone = document.getElementById('quotePhone');
    const insuranceType = document.getElementById('quoteInsuranceType');
    
    if (name.value.trim() === '') {
        document.getElementById('quoteNameError').textContent = 'Full name is required';
        name.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (!validateEmail(email.value)) {
        document.getElementById('quoteEmailError').textContent = 'Please enter a valid email address';
        email.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (!validatePhone(phone.value)) {
        document.getElementById('quotePhoneError').textContent = 'Please enter a valid phone number (at least 10 digits)';
        phone.parentElement.classList.add('error');
        isValid = false;
    }
    
    if (insuranceType.value === '') {
        document.getElementById('quoteInsuranceTypeError').textContent = 'Please select an insurance type';
        insuranceType.parentElement.classList.add('error');
        isValid = false;
    }
    
    return isValid;
}

// Event Listeners
loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(loginModal);
});

signupBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(signupModal);
});

heroGetQuote.addEventListener('click', () => {
    openModal(quoteModal);
});

heroLearnMore.addEventListener('click', () => {
    document.getElementById('insurance-plans').scrollIntoView({ behavior: 'smooth' });
});

ctaGetStarted.addEventListener('click', () => {
    if (currentUser) {
        openModal(quoteModal);
    } else {
        openModal(signupModal);
    }
});

ctaContact.addEventListener('click', () => {
    showToast('Our team will contact you shortly!');
});

switchToSignup.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(loginModal);
    openModal(signupModal);
});

switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(signupModal);
    openModal(loginModal);
});

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        closeAllModals();
    });
});

// CAPTCHA Refresh Buttons
loginCaptchaRefresh.addEventListener('click', () => {
    loginCaptchaValue = generateCaptcha();
    loginCaptchaCode.textContent = loginCaptchaValue;
    document.getElementById('loginCaptcha').value = '';
});

signupCaptchaRefresh.addEventListener('click', () => {
    signupCaptchaValue = generateCaptcha();
    signupCaptchaCode.textContent = signupCaptchaValue;
    document.getElementById('signupCaptcha').value = '';
});

// Close modal when clicking outside of it
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeAllModals();
    }
});

// Plan Details Buttons
planDetailsBtns.forEach(button => {
    button.addEventListener('click', () => {
        const planType = button.getAttribute('data-plan');
        showInsuranceDetails(planType);
    });
});

// Footer plan links
document.querySelectorAll('.footer-column a[data-plan]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const planType = link.getAttribute('data-plan');
        showInsuranceDetails(planType);
    });
});

// FAQ Toggle
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        faqItem.classList.toggle('active');
    });
});

// Dashboard Link
dashboardLink.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Dashboard feature coming soon!');
});

// Logout Button
logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    logoutUser();
});

// Show Insurance Details
function showInsuranceDetails(planType) {
    const plan = insuranceData[planType];
    const content = document.getElementById('insuranceDetailsContent');
    
    if (!plan) return;
    
    content.innerHTML = `
        <div class="insurance-details">
            <div class="detail-header">
                <div class="detail-icon">
                    <i class="${plan.icon}"></i>
                </div>
                <h2>${plan.title}</h2>
                <p>${plan.fullDescription}</p>
            </div>
            
            <div class="detail-content">
                <div class="detail-section">
                    <h3>Coverage Details</h3>
                    <ul class="coverage-list">
                        ${plan.coverages.map(coverage => `<li>${coverage}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="detail-section">
                    <h3>Pricing Options</h3>
                    <div class="pricing-options">
                        ${plan.pricing.map(option => `
                            <div class="pricing-option">
                                <h4>${option.plan}</h4>
                                <div class="price">${option.price}</div>
                                <p>${option.coverage}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="detail-section">
                    <h3>Additional Benefits</h3>
                    <ul class="coverage-list">
                        ${plan.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="detail-actions">
                <button class="btn-primary" id="getQuoteFromDetails">
                    <i class="fas fa-calculator"></i>
                    Get Instant Quote
                </button>
            </div>
        </div>
    `;
    
    openModal(insuranceDetailsModal);
    
    // Add event listeners to the new buttons
    document.getElementById('getQuoteFromDetails').addEventListener('click', () => {
        closeModal(insuranceDetailsModal);
        openModal(quoteModal);
        document.getElementById('quoteInsuranceType').value = planType;
    });
}

// Form Submissions
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateLoginForm()) {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // In a real application, you would authenticate with a server
        const userData = {
            name: email.split('@')[0],
            email: email,
            phone: '123-456-7890'
        };
        
        loginUser(userData);
        loginForm.reset();
        
        // Reset CAPTCHA
        loginCaptchaValue = generateCaptcha();
        loginCaptchaCode.textContent = loginCaptchaValue;
    } else {
        showToast('Please check the form for errors', true);
    }
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateSignupForm()) {
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const phone = document.getElementById('signupPhone').value;
        
        // In a real application, you would send this data to a server
        const userData = {
            name: name,
            email: email,
            phone: phone
        };
        
        loginUser(userData);
        signupForm.reset();
        
        // Reset CAPTCHA
        signupCaptchaValue = generateCaptcha();
        signupCaptchaCode.textContent = signupCaptchaValue;
    } else {
        showToast('Please check the form for errors', true);
    }
});

quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateQuoteForm()) {
        const name = document.getElementById('quoteName').value;
        const email = document.getElementById('quoteEmail').value;
        const phone = document.getElementById('quotePhone').value;
        const insuranceType = document.getElementById('quoteInsuranceType').value;
        const details = document.getElementById('quoteDetails').value;
        
        // Store user data for payment
        const userData = {
            name: name,
            email: email,
            phone: phone,
            insuranceType: insuranceType,
            details: details
        };
        
        // Show quote results
        showQuoteResults(userData);
        quoteForm.reset();
    } else {
        showToast('Please check the form for errors', true);
    }
});

// Mobile Menu Toggle
mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Toggle menu icon
    const menuIcon = mobileMenu.querySelector('i');
    if (navMenu.classList.contains('active')) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
});

// Close toast when X is clicked
toastClose.addEventListener('click', () => {
    toast.style.display = 'none';
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
            mobileMenu.querySelector('i').classList.remove('fa-times');
            mobileMenu.querySelector('i').classList.add('fa-bars');
        }
    });
});

// Add animation to elements when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.plan-card, .step, .testimonial-card, .partner-card, .stat-item, .faq-item').forEach(el => {
    observer.observe(el);
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .plan-card, .step, .testimonial-card, .partner-card, .stat-item, .faq-item {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .plan-card.animate-in, .step.animate-in, .testimonial-card.animate-in, .partner-card.animate-in, .stat-item.animate-in, .faq-item.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .plan-card:nth-child(1) { transition-delay: 0.1s; }
    .plan-card:nth-child(2) { transition-delay: 0.2s; }
    .plan-card:nth-child(3) { transition-delay: 0.3s; }
    .plan-card:nth-child(4) { transition-delay: 0.4s; }
    .plan-card:nth-child(5) { transition-delay: 0.5s; }
    .plan-card:nth-child(6) { transition-delay: 0.6s; }
    
    .step:nth-child(1) { transition-delay: 0.1s; }
    .step:nth-child(2) { transition-delay: 0.2s; }
    .step:nth-child(3) { transition-delay: 0.3s; }
    .step:nth-child(4) { transition-delay: 0.4s; }
    
    .testimonial-card:nth-child(1) { transition-delay: 0.1s; }
    .testimonial-card:nth-child(2) { transition-delay: 0.2s; }
    .testimonial-card:nth-child(3) { transition-delay: 0.3s; }
    
    .partner-card:nth-child(1) { transition-delay: 0.1s; }
    .partner-card:nth-child(2) { transition-delay: 0.2s; }
    .partner-card:nth-child(3) { transition-delay: 0.3s; }
    .partner-card:nth-child(4) { transition-delay: 0.4s; }
    
    .stat-item:nth-child(1) { transition-delay: 0.1s; }
    .stat-item:nth-child(2) { transition-delay: 0.2s; }
    .stat-item:nth-child(3) { transition-delay: 0.3s; }
    .stat-item:nth-child(4) { transition-delay: 0.4s; }
    
    .faq-item:nth-child(1) { transition-delay: 0.1s; }
    .faq-item:nth-child(2) { transition-delay: 0.2s; }
    .faq-item:nth-child(3) { transition-delay: 0.3s; }
    .faq-item:nth-child(4) { transition-delay: 0.4s; }
    .faq-item:nth-child(5) { transition-delay: 0.5s; }
    .faq-item:nth-child(6) { transition-delay: 0.6s; }
`;
document.head.appendChild(style);

// Quote Results Functions
function showQuoteResults(formData) {
    const content = document.getElementById('quoteResultsContent');
    const insuranceType = formData.insuranceType;
    const quotes = generateSampleQuotes(insuranceType);
    
    content.innerHTML = `
        <div class="quote-results">
            <div class="quote-summary">
                <div class="summary-item">
                    <span class="label">Customer Name:</span>
                    <span class="value">${formData.name}</span>
                </div>
                <div class="summary-item">
                    <span class="label">Insurance Type:</span>
                    <span class="value">${insuranceData[insuranceType]?.title || insuranceType}</span>
                </div>
                <div class="summary-item">
                    <span class="label">Quote ID:</span>
                    <span class="value">Q-${Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                </div>
                <div class="summary-item">
                    <span class="label">Generated:</span>
                    <span class="value">${new Date().toLocaleDateString()}</span>
                </div>
            </div>
            
            <div class="quote-options">
                <h3>Recommended Plans</h3>
                ${quotes.map((quote, index) => `
                    <div class="quote-option ${index === 1 ? 'recommended' : ''}">
                        ${index === 1 ? '<div class="recommended-badge">Most Popular</div>' : ''}
                        <div class="quote-header">
                            <h4>${quote.planName}</h4>
                            <div class="quote-price">
                                <span class="amount">${quote.monthlyPrice}</span>
                                <span class="period">/month</span>
                            </div>
                        </div>
                        <div class="quote-coverage">
                            <h5>Coverage Includes:</h5>
                            <ul>
                                ${quote.coverage.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="quote-features">
                            ${quote.features.map(feature => `
                                <div class="feature">
                                    <i class="fas fa-check"></i>
                                    <span>${feature}</span>
                                </div>
                            `).join('')}
                        </div>
                        <div class="quote-actions">
                            <button class="btn-primary select-plan" data-quote='${JSON.stringify(quote)}'>
                                <i class="fas fa-shield-alt"></i>
                                Select This Plan
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    closeModal(quoteModal);
    openModal(quoteResultsModal);
    
    // Add event listeners
    document.querySelectorAll('.select-plan').forEach(btn => {
        btn.addEventListener('click', function() {
            const quoteData = JSON.parse(this.getAttribute('data-quote'));
            currentQuoteData = quoteData;
            startPurchaseProcess(quoteData, formData);
        });
    });
}

function generateSampleQuotes(insuranceType) {
    const baseQuotes = {
        auto: [
            {
                planName: "Basic Liability",
                monthlyPrice: "$45",
                coverage: ["Bodily Injury Liability", "Property Damage Liability", "State Minimum Coverage"],
                features: ["24/7 Claims Support", "Online Policy Management", "Basic Roadside Assistance"]
            },
            {
                planName: "Complete Protection",
                monthlyPrice: "$75",
                coverage: ["Full Coverage", "Collision & Comprehensive", "Rental Car", "Roadside Assistance"],
                features: ["24/7 Claims Support", "Accident Forgiveness", "Rental Coverage", "Full Roadside Assistance"]
            },
            {
                planName: "Premium Elite",
                monthlyPrice: "$95",
                coverage: ["Maximum Coverage", "Zero Deductible Option", "Rental Car", "Trip Interruption"],
                features: ["24/7 Concierge", "Accident Forgiveness", "New Car Replacement", "Deductible Rewards"]
            }
        ],
        home: [
            {
                planName: "Essential Home",
                monthlyPrice: "$60",
                coverage: ["Dwelling Coverage", "Personal Liability", "Theft Protection"],
                features: ["Basic Claims Support", "Online Documentation", "24/7 Emergency Line"]
            },
            {
                planName: "Complete Home",
                monthlyPrice: "$95",
                coverage: ["Extended Dwelling", "Personal Property", "Additional Living Expenses", "Liability"],
                features: ["Dedicated Claims Handler", "Quick Claim Processing", "Home Repair Network"]
            },
            {
                planName: "Elite Home",
                monthlyPrice: "$130",
                coverage: ["Guaranteed Replacement", "Valuable Items", "Identity Theft", "Water Backup"],
                features: ["Concierge Service", "Pre-Approved Repair Network", "Expedited Claims"]
            }
        ],
        health: [
            {
                planName: "Bronze",
                monthlyPrice: "$85",
                coverage: ["Preventive Care", "Emergency Services", "Prescription Drugs"],
                features: ["Nationwide Network", "Telemedicine", "Wellness Program"]
            },
            {
                planName: "Silver",
                monthlyPrice: "$120",
                coverage: ["Comprehensive Medical", "Specialist Visits", "Mental Health", "Prescription"],
                features: ["Extended Network", "24/7 Nurse Line", "Health Coaching", "Discount Programs"]
            },
            {
                planName: "Gold",
                monthlyPrice: "$160",
                coverage: ["Full Coverage", "No Referral Needed", "Alternative Medicine", "Dental & Vision"],
                features: ["Premium Network", "Concierge Service", "Second Opinion", "Global Coverage"]
            }
        ],
        life: [
            {
                planName: "Term 20",
                monthlyPrice: "$30",
                coverage: ["$250,000 Death Benefit", "20 Year Term", "Convertible Option"],
                features: ["Fixed Premiums", "Renewable", "Living Benefits", "Online Management"]
            },
            {
                planName: "Term 30",
                monthlyPrice: "$45",
                coverage: ["$250,000 Death Benefit", "30 Year Term", "Convertible Option"],
                features: ["Fixed Premiums", "Renewable", "Living Benefits", "Online Management"]
            },
            {
                planName: "Whole Life",
                monthlyPrice: "$100",
                coverage: ["$100,000 Death Benefit", "Lifetime Coverage", "Cash Value Accumulation"],
                features: ["Guaranteed Premiums", "Cash Value", "Dividends", "Loan Options"]
            }
        ],
        travel: [
            {
                planName: "Single Trip",
                monthlyPrice: "$15",
                coverage: ["Trip Cancellation", "Emergency Medical", "Lost Luggage", "Travel Delay"],
                features: ["Single Trip Coverage", "24/7 Assistance", "Easy Claims", "Mobile App"]
            },
            {
                planName: "Annual Multi-Trip",
                monthlyPrice: "$120",
                coverage: ["Multiple Trips Coverage", "Emergency Medical", "Lost Luggage", "Cancel for Any Reason"],
                features: ["Annual Coverage", "All Trips Covered", "Higher Limits", "Family Included"]
            },
            {
                planName: "Family Plan",
                monthlyPrice: "$200",
                coverage: ["Family Coverage", "Emergency Medical", "Child Care", "Pet Care"],
                features: ["Entire Family", "Children Free", "Pet Coverage", "24/7 Support"]
            }
        ],
        business: [
            {
                planName: "Startup",
                monthlyPrice: "$99",
                coverage: ["General Liability", "Property Insurance", "Business Interruption"],
                features: ["Basic Coverage", "Online Management", "Claims Support", "Risk Assessment"]
            },
            {
                planName: "Growth",
                monthlyPrice: "$199",
                coverage: ["Enhanced Liability", "Property Insurance", "Cyber Liability", "Professional Liability"],
                features: ["Comprehensive Coverage", "Dedicated Agent", "Quick Claims", "Risk Management"]
            },
            {
                planName: "Enterprise",
                monthlyPrice: "$399",
                coverage: ["Full Coverage", "Executive Protection", "International Coverage", "Custom Solutions"],
                features: ["Customizable", "24/7 Support", "Global Coverage", "Risk Consulting"]
            }
        ]
    };
    
    return baseQuotes[insuranceType] || baseQuotes.auto;
}

function startPurchaseProcess(quoteData, formData) {
    if (!currentUser) {
        // Create a temporary user from form data
        currentUser = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone
        };
        updateUIForLoggedInUser();
    }
    
    // Show payment modal with the selected plan
    showPaymentModal(quoteData, formData);
}

// Payment Functions
function showPaymentModal(quoteData, userData) {
    const content = document.getElementById('paymentContent');
    const paymentId = 'PAY-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    content.innerHTML = `
        <div class="payment-container">
            <div class="user-welcome">
                <h3><i class="fas fa-user"></i> Welcome, ${userData.name}!</h3>
                <p>Complete your purchase to get protected</p>
            </div>

            <div class="payment-summary">
                <div class="payment-summary-item">
                    <span class="label">Insurance Plan:</span>
                    <span class="value">${quoteData.planName}</span>
                </div>
                <div class="payment-summary-item">
                    <span class="label">Amount:</span>
                    <span class="value">${quoteData.monthlyPrice}</span>
                </div>
                <div class="payment-summary-item">
                    <span class="label">Payment ID:</span>
                    <span class="value">${paymentId}</span>
                </div>
            </div>

            <div class="policy-details">
                <h4>Policy Coverage Includes:</h4>
                <ul class="policy-features">
                    ${quoteData.coverage.map(item => `<li><i class="fas fa-check"></i>${item}</li>`).join('')}
                </ul>
            </div>

            <div class="payment-methods">
                <div class="payment-tabs">
                    <div class="payment-tab active" data-tab="upi">UPI</div>
                    <div class="payment-tab" data-tab="card">Card</div>
                    <div class="payment-tab" data-tab="netbanking">Net Banking</div>
                    <div class="payment-tab" data-tab="wallet">Wallet</div>
                </div>

                <!-- UPI Payment -->
                <div class="payment-tab-content active" id="upiTab">
                    <div class="payment-option selected" data-method="upi">
                        <div class="payment-option-header">
                            <div class="payment-option-icon">
                                <i class="fas fa-mobile-alt"></i>
                            </div>
                            <div>
                                <div class="payment-option-title">UPI Payment</div>
                                <div class="payment-option-details">Pay using any UPI app</div>
                            </div>
                        </div>
                        
                        <div class="qr-container">
                            <div class="qr-code"></div>
                            <p>Scan this QR code with any UPI app</p>
                        </div>
                        
                        <div class="upi-id">
                            secureinsure.pay@okicici
                        </div>
                        
                        <div class="payment-actions">
                            <button class="btn-primary" id="payWithUPI">
                                <i class="fas fa-check-circle"></i>
                                Confirm Payment
                            </button>
                            <button class="btn-outline" id="copyUPI">
                                <i class="fas fa-copy"></i>
                                Copy UPI ID
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Card Payment -->
                <div class="payment-tab-content" id="cardTab">
                    <div class="payment-option" data-method="card">
                        <div class="payment-option-header">
                            <div class="payment-option-icon">
                                <i class="fas fa-credit-card"></i>
                            </div>
                            <div>
                                <div class="payment-option-title">Credit/Debit Card</div>
                                <div class="payment-option-details">Visa, Mastercard, RuPay accepted</div>
                            </div>
                        </div>
                        
                        <form class="card-form">
                            <div class="form-group">
                                <label for="cardNumber">Card Number</label>
                                <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19">
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="expiryDate">Expiry Date</label>
                                    <input type="text" id="expiryDate" placeholder="MM/YY" maxlength="5">
                                </div>
                                <div class="form-group">
                                    <label for="cvv">CVV</label>
                                    <input type="text" id="cvv" placeholder="123" maxlength="3">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label for="cardName">Name on Card</label>
                                <input type="text" id="cardName" placeholder="John Doe">
                            </div>
                            
                            <div class="payment-actions">
                                <button type="button" class="btn-primary" id="payWithCard">
                                    <i class="fas fa-lock"></i>
                                    Pay Securely
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Net Banking -->
                <div class="payment-tab-content" id="netbankingTab">
                    <div class="payment-option" data-method="netbanking">
                        <div class="payment-option-header">
                            <div class="payment-option-icon">
                                <i class="fas fa-university"></i>
                            </div>
                            <div>
                                <div class="payment-option-title">Net Banking</div>
                                <div class="payment-option-details">Transfer directly from your bank</div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="bankSelect">Select Your Bank</label>
                            <select id="bankSelect">
                                <option value="">Choose your bank</option>
                                <option value="sbi">State Bank of India</option>
                                <option value="hdfc">HDFC Bank</option>
                                <option value="icici">ICICI Bank</option>
                                <option value="axis">Axis Bank</option>
                                <option value="kotak">Kotak Mahindra Bank</option>
                                <option value="pnb">Punjab National Bank</option>
                            </select>
                        </div>
                        
                        <div class="payment-actions">
                            <button class="btn-primary" id="payWithNetbanking">
                                <i class="fas fa-arrow-right"></i>
                                Continue to Bank
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Wallet -->
                <div class="payment-tab-content" id="walletTab">
                    <div class="payment-option" data-method="wallet">
                        <div class="payment-option-header">
                            <div class="payment-option-icon">
                                <i class="fas fa-wallet"></i>
                            </div>
                            <div>
                                <div class="payment-option-title">Digital Wallet</div>
                                <div class="payment-option-details">Pay using your wallet balance</div>
                            </div>
                        </div>
                        
                        <div class="wallet-options">
                            <div class="payment-option" data-wallet="paytm">
                                <div class="payment-option-header">
                                    <div class="payment-option-icon" style="color: #002e6e;">
                                        <i class="fab fa-google-wallet"></i>
                                    </div>
                                    <div class="payment-option-title">Paytm</div>
                                </div>
                            </div>
                            
                            <div class="payment-option" data-wallet="phonepe">
                                <div class="payment-option-header">
                                    <div class="payment-option-icon" style="color: #673ab7;">
                                        <i class="fas fa-mobile-alt"></i>
                                    </div>
                                    <div class="payment-option-title">PhonePe</div>
                                </div>
                            </div>
                            
                            <div class="payment-option" data-wallet="amazonpay">
                                <div class="payment-option-header">
                                    <div class="payment-option-icon" style="color: #ff9900;">
                                        <i class="fab fa-amazon-pay"></i>
                                    </div>
                                    <div class="payment-option-title">Amazon Pay</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="payment-actions">
                            <button class="btn-primary" id="payWithWallet">
                                <i class="fas fa-check"></i>
                                Pay with Wallet
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="payment-security">
                <i class="fas fa-shield-alt"></i>
                Your payment is secure and encrypted
            </div>
        </div>
    `;

    closeModal(quoteResultsModal);
    openModal(paymentModal);
    setupPaymentEventListeners(quoteData, userData, paymentId);
}

function setupPaymentEventListeners(quoteData, userData, paymentId) {
    // Payment tabs
    document.querySelectorAll('.payment-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab
            document.querySelectorAll('.payment-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            document.querySelectorAll('.payment-tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabId + 'Tab').classList.add('active');
        });
    });

    // UPI Payment
    document.getElementById('payWithUPI').addEventListener('click', function() {
        processPayment(quoteData, userData, paymentId, 'upi');
    });

    document.getElementById('copyUPI').addEventListener('click', function() {
        navigator.clipboard.writeText('secureinsure.pay@okicici');
        showToast('UPI ID copied to clipboard!');
    });

    // Card Payment
    document.getElementById('payWithCard').addEventListener('click', function() {
        processPayment(quoteData, userData, paymentId, 'card');
    });

    // Net Banking
    document.getElementById('payWithNetbanking').addEventListener('click', function() {
        processPayment(quoteData, userData, paymentId, 'netbanking');
    });

    // Wallet
    document.getElementById('payWithWallet').addEventListener('click', function() {
        processPayment(quoteData, userData, paymentId, 'wallet');
    });

    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ');
            e.target.value = formattedValue || '';
        });
    }

    // Expiry date formatting
    const expiryDateInput = document.getElementById('expiryDate');
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
}

function processPayment(quoteData, userData, paymentId, method) {
    const submitBtn = document.querySelector(`#payWith${method.charAt(0).toUpperCase() + method.slice(1)}`);
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    // Simulate payment processing
    setTimeout(() => {
        showPaymentSuccess(quoteData, userData, paymentId, method);
    }, 2000);
}

function showPaymentSuccess(quoteData, userData, paymentId, method) {
    const content = document.getElementById('paymentContent');
    
    content.innerHTML = `
        <div class="payment-success">
            <div class="success-animation">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2>Payment Successful!</h2>
            <p>Your ${quoteData.planName} insurance has been activated</p>
            
            <div class="payment-summary">
                <div class="payment-summary-item">
                    <span class="label">Transaction ID:</span>
                    <span class="value">${paymentId}</span>
                </div>
                <div class="payment-summary-item">
                    <span class="label">Amount Paid:</span>
                    <span class="value">${quoteData.monthlyPrice}</span>
                </div>
                <div class="payment-summary-item">
                    <span class="label">Payment Method:</span>
                    <span class="value">${method.toUpperCase()}</span>
                </div>
                <div class="payment-summary-item">
                    <span class="label">Status:</span>
                    <span class="value">Active</span>
                </div>
            </div>

            <div class="policy-details">
                <h4>Your Policy Details</h4>
                <ul class="policy-features">
                    <li><i class="fas fa-check"></i>Policy Number: POL-${Math.random().toString(36).substr(2, 9).toUpperCase()}</li>
                    <li><i class="fas fa-check"></i>Start Date: ${new Date().toLocaleDateString()}</li>
                    <li><i class="fas fa-check"></i>Renewal: Monthly</li>
                    <li><i class="fas fa-check"></i>Policy documents sent to your email</li>
                </ul>
            </div>

            <div class="payment-actions">
                <button class="btn-primary" id="viewPolicy">
                    <i class="fas fa-file-contract"></i>
                    View Policy
                </button>
                <button class="btn-outline" id="downloadReceipt">
                    <i class="fas fa-download"></i>
                    Download Receipt
                </button>
            </div>
        </div>
    `;

    // Add event listeners for success actions
    document.getElementById('viewPolicy').addEventListener('click', function() {
        showToast('Policy details will be available in your dashboard');
        closeModal(paymentModal);
    });

    document.getElementById('downloadReceipt').addEventListener('click', function() {
        showToast('Receipt downloaded successfully!');
    });

    // Save policy to user's account
    saveUserPolicy(quoteData, paymentId);
}

function saveUserPolicy(quoteData, paymentId) {
    if (currentUser) {
        let userPolicies = JSON.parse(localStorage.getItem('userPolicies')) || {};
        if (!userPolicies[currentUser.email]) {
            userPolicies[currentUser.email] = [];
        }
        
        const policy = {
            id: paymentId,
            planName: quoteData.planName,
            price: quoteData.monthlyPrice,
            purchaseDate: new Date().toISOString(),
            status: 'active',
            type: document.getElementById('quoteInsuranceType')?.value || 'auto'
        };
        
        userPolicies[currentUser.email].push(policy);
        localStorage.setItem('userPolicies', JSON.stringify(userPolicies));
    }
}

// Add user welcome styles
const userWelcomeStyles = `
    .user-welcome {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        border-radius: 10px;
        margin-bottom: 20px;
        text-align: center;
    }
    
    .user-welcome h3 {
        margin-bottom: 5px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
    }
    
    .user-welcome p {
        opacity: 0.9;
        margin: 0;
    }
`;

const userStyleSheet = document.createElement('style');
userStyleSheet.textContent = userWelcomeStyles;
document.head.appendChild(userStyleSheet);

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
    
    // Add some sample user policies if logged in
    if (currentUser) {
        console.log('User is logged in:', currentUser);
    }
});