
// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.mobile-nav');
const closeBtn = document.querySelector('.close-menu');

function toggleMenu() {
    hamburger.classList.toggle('open');
    nav.classList.toggle('open');
    document.body.classList.toggle('menu-open');
}

hamburger.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', toggleMenu);

// Handle mobile nav links
document.querySelectorAll('.mobile-nav a').forEach(a => {
    a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const id = href.substring(1);
            const section = document.getElementById(id);
            if (section) {
                section.style.display = 'block';
                section.scrollIntoView({ behavior: 'smooth' });
            }
            toggleMenu();
        }
    });
});

// Slideshow functionality
document.addEventListener('DOMContentLoaded', function() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    let interval = setInterval(nextSlide, 4000);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    showSlide(0);

    document.querySelector('.slideshow').addEventListener('click', nextSlide);

    // --- Search & highlight functionality ---
    const searchInputs = document.querySelectorAll('.search-input');
    const searchContainers = document.querySelectorAll('.hero-description, main p, main h1, main h2, main h3, main li, .slide-caption');

    function escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function removeHighlights() {
        searchContainers.forEach(el => {
            if (!el) return;
            el.innerHTML = el.innerHTML.replace(/<span class="search-highlight">(.*?)<\/span>/gi, '$1');
        });
    }

    function highlightMatches(term) {
        if (!term) return;
        const re = new RegExp(escapeRegExp(term), 'gi');
        searchContainers.forEach(el => {
            if (!el) return;
            // Don't process empty elements
            if (!el.innerHTML || !el.textContent) return;
            el.innerHTML = el.innerHTML.replace(re, match => `<span class="search-highlight">${match}</span>`);
        });
    }

    function performSearch(term) {
        removeHighlights();
        const q = (term || '').trim();
        if (!q) return;
        highlightMatches(q);
    }

    if (searchInputs && searchInputs.length) {
        // bind listeners to all search inputs and keep them in sync
        searchInputs.forEach((input) => {
            input.addEventListener('input', (e) => {
                const v = e.target.value;
                // sync other inputs
                searchInputs.forEach(si => { if (si !== input) si.value = v; });
                performSearch(v);
            });
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    searchInputs.forEach(si => si.value = '');
                    performSearch('');
                }
            });
        });
    }
});

// Talent image interactions: zoom on hover is handled via CSS (:hover)

// Summary toggle (Lire plus / +)
document.addEventListener('DOMContentLoaded', function(){
    const toggles = document.querySelectorAll('.summary-toggle');
    toggles.forEach(btn => {
        btn.addEventListener('click', () => {
            const block = btn.closest('.summary-block');
            const expanded = block.classList.toggle('expanded');
            btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            // update label text for desktop if present
            const labelDesktop = btn.querySelector('.label-desktop');
            const labelMobile = btn.querySelector('.label-mobile');
            if(labelDesktop) labelDesktop.textContent = expanded ? 'Lire moins' : 'Lire plus';
            if(labelMobile) labelMobile.textContent = expanded ? '−' : '+';
        });
    });
});