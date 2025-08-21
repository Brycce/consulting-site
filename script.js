// Beautiful accordion toggle functionality
function toggleAccordion(element) {
    const accordionHeader = element.querySelector('.Accordion_flex__NjGtE');
    const icon = element.querySelector('.Accordion_icon___3fpj');
    const contentSection = element.nextElementSibling;
    
    if (contentSection.classList.contains('open')) {
        // Close accordion
        contentSection.classList.remove('open');
        accordionHeader.classList.remove('Accordion_active__b7b8d');
        icon.textContent = '▸';
        element.setAttribute('aria-expanded', 'false');
    } else {
        // Open accordion
        contentSection.classList.add('open');
        accordionHeader.classList.add('Accordion_active__b7b8d');
        icon.textContent = '▾';
        element.setAttribute('aria-expanded', 'true');
    }
}

// Removed canvas animation for cleaner, modern design

// Focus handling for accessibility
document.addEventListener('DOMContentLoaded', function() {
    // Add keyboard navigation for accordion items
    const accordions = document.querySelectorAll('.Row_row__w1H__[role="button"]');
    
    accordions.forEach(accordion => {
        accordion.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleAccordion(this);
            }
        });
        
        // Make sure tabindex is set for keyboard navigation
        if (!accordion.hasAttribute('tabindex')) {
            accordion.setAttribute('tabindex', '0');
        }
    });
    
    // Enhanced focus styles for action list items
    const actionItems = document.querySelectorAll('.ActionListItem_item__rTQlb');
    
    actionItems.forEach(item => {
        if (!item.hasAttribute('tabindex')) {
            item.setAttribute('tabindex', '0');
        }
    });
});

// Smooth scroll behavior for internal links
document.addEventListener('DOMContentLoaded', function() {
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});