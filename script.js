// ============================================
// STICKY BUTTON LOGIC (Mobile)
// ============================================

const stickyButton = document.getElementById('stickyButton');
const paymentSection = document.getElementById('payment');

function updateStickyButton() {
    if (!stickyButton || !paymentSection) return;

    const isMobile = window.innerWidth < 768;
    
    if (!isMobile) {
        stickyButton.classList.remove('visible');
        return;
    }

    const paymentRect = paymentSection.getBoundingClientRect();
    const isPaymentVisible = paymentRect.top < window.innerHeight && paymentRect.bottom > 0;
    
    if (isPaymentVisible) {
        stickyButton.classList.add('visible');
    } else {
        stickyButton.classList.remove('visible');
    }
}

// Show sticky button when user scrolls past hero section on mobile
function handleScroll() {
    updateStickyButton();
}

// Initial check
updateStickyButton();

// Listen to scroll events (will be replaced with optimized version below)
window.addEventListener('resize', updateStickyButton);

// ============================================
// SMOOTH SCROLL TO PAYMENT
// ============================================

function scrollToPayment() {
    if (paymentSection) {
        const offset = 80; // Offset for sticky button
        const elementPosition = paymentSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ============================================
// PAYMENT HANDLER
// ============================================

function handlePayment() {
    // Here you would integrate with your payment system
    // For now, we'll just scroll to payment section and show an alert
    scrollToPayment();
    
    // In production, this would open payment modal or redirect to payment page
    // Example:
    // window.location.href = 'https://your-payment-link.com';
    // or
    // openPaymentModal();
    
    console.log('Payment initiated');
}

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for fade-in animation
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.arithmetic, .author, .week-block, .payment');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Throttle scroll events for better performance
let ticking = false;

function optimizedScrollHandler() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            handleScroll();
            ticking = false;
        });
        ticking = true;
    }
}

// Use optimized scroll handler
window.addEventListener('scroll', optimizedScrollHandler, { passive: true });

