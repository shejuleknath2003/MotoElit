// Lucide icons are initialized in the HTML

// Tab Switching Logic
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.style.display = 'none');

        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show corresponding tab content
        const tabId = `tab-${btn.getAttribute('data-tab')}`;
        document.getElementById(tabId).style.display = 'block';
    });
});

// FAQ Accordion Logic
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('i');

    question.addEventListener('click', () => {
        const isOpen = answer.style.display === 'block';
        
        // Close all other FAQs
        faqItems.forEach(otherItem => {
            otherItem.querySelector('.faq-answer').style.display = 'none';
            otherItem.querySelector('i').style.transform = 'rotate(0deg)';
        });

        // Toggle current FAQ
        if (!isOpen) {
            answer.style.display = 'block';
            icon.style.transform = 'rotate(180deg)';
        } else {
            answer.style.display = 'none';
            icon.style.transform = 'rotate(0deg)';
        }
    });
});

// Reveal on Scroll Logic
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => revealObserver.observe(el));

// Sticky Header on Scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.padding = '10px 0';
        nav.style.background = 'rgba(15, 23, 42, 0.9)';
    } else {
        nav.style.padding = '20px 0';
        nav.style.background = 'rgba(255, 255, 255, 0.03)';
    }
});

// Form Submission Mock
const quoteButtons = document.querySelectorAll('button.btn-primary');
quoteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const input = btn.parentElement.querySelector('input');
        if (input && input.value.trim() === "") {
            alert("Please enter your vehicle registration number.");
            return;
        }
        btn.innerText = "Finding Quotes...";
        btn.disabled = true;
        setTimeout(() => {
            alert("Great! We found 15+ quotes matching your criteria. Redirecting to comparison...");
            btn.innerText = "View Quotes";
            btn.disabled = false;
        }, 1500);
    });
});
