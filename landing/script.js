const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    body.classList.add('dark');
    updateThemeIcon(true);
    updateSVGsForTheme(true);
} else {
    updateSVGsForTheme(false);
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    updateThemeIcon(isDark);
    updateSVGsForTheme(isDark);

    // Save theme preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

function updateThemeIcon(isDark) {
    const icon = themeToggle.querySelector('svg');
    if (isDark) {
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
    } else {
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>';
    }
}

function updateSVGsForTheme(isDark) {
    // Aplicar color-scheme al documento
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    document.body.style.colorScheme = isDark ? 'dark' : 'light';
    
    // Recargar los logos SVG con un timestamp para invalidar caché
    // Esto fuerza al navegador a re-evaluar las media queries del SVG
    document.querySelectorAll('img[src*="fluent-"]').forEach(img => {
        const src = img.getAttribute('src');
        const baseSrc = src.split('?')[0];
        const timestamp = new Date().getTime();
        img.setAttribute('src', baseSrc + '?t=' + timestamp);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-float-in');
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section > div').forEach(section => {
    observer.observe(section);
});
