// Main JavaScript for Drama Catalog

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function () {
    initializePage();
    setupEventListeners();
    renderDramas();
});

// Initialize page
function initializePage() {
    // Header scroll effect
    window.addEventListener('scroll', function () {
        const header = document.querySelector('.header');
        const backToTop = document.getElementById('backToTop');

        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top visibility
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // Back to top click
    document.getElementById('backToTop').addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);

    // Genre filter
    const genreFilter = document.getElementById('genreFilter');
    genreFilter.addEventListener('change', handleGenreFilter);

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }

    // Search Toggle for mobile
    const searchIcon = document.getElementById('searchIcon');
    const searchBox = document.getElementById('searchBox');

    if (searchIcon) {
        searchIcon.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                searchBox.classList.toggle('active');
                if (searchBox.classList.contains('active')) {
                    searchInput.focus();
                }
            }
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').className = 'fas fa-bars';
            }

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target) && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').className = 'fas fa-bars';
            }
            if (!searchBox.contains(e.target) && !searchIcon.contains(e.target) && searchBox.classList.contains('active')) {
                searchBox.classList.remove('active');
            }
        }
    });
}

// Handle genre filter
function handleGenreFilter(e) {
    const selectedGenre = e.target.value;

    // Show all dramas if "all" is selected
    if (selectedGenre === 'all') {
        document.querySelectorAll('.drama-card').forEach(card => {
            card.style.display = 'block';
        });
        updateSectionVisibility();
        return;
    }

    // Filter dramas by genre
    document.querySelectorAll('.drama-card').forEach(card => {
        const genre = card.dataset.genre;
        if (genre && genre.includes(selectedGenre)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

    updateSectionVisibility();
}

// Update section visibility based on visible cards
function updateSectionVisibility() {
    document.querySelectorAll('.drama-section').forEach(section => {
        const grid = section.querySelector('.drama-grid');
        const cards = Array.from(grid.querySelectorAll('.drama-card'));
        const visibleCards = cards.filter(card =>
            card.style.display !== 'none' && window.getComputedStyle(card).display !== 'none'
        );

        if (visibleCards.length === 0) {
            section.classList.add('hidden');
        } else {
            section.classList.remove('hidden');
        }
    });
}

// Render all dramas
function renderDramas() {
    renderDramaSection('korean', dramas.korean);
    renderDramaSection('chinese', dramas.chinese);
    renderDramaSection('thai', dramas.thai);
    renderDramaSection('japanese', dramas.japanese);
}

// Render drama section
function renderDramaSection(language, dramaList) {
    const grid = document.getElementById(`${language}Grid`);
    grid.innerHTML = '';

    dramaList.forEach(drama => {
        const card = createDramaCard(drama, language);
        grid.appendChild(card);
    });
}

// Create drama card
function createDramaCard(drama, language) {
    const card = document.createElement('div');
    card.className = 'drama-card';
    card.dataset.genre = drama.genre;
    card.onclick = () => openDramaModal(drama, language);

    // Generate gradient colors based on drama id
    const gradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    ];

    const gradientIndex = drama.id % gradients.length;

    // Create poster HTML - use poster if available, otherwise use gradient
    const posterHTML = drama.poster
        ? `<div class="drama-poster" style="background-image: url('${drama.poster}')">
               <div class="play-icon">
                   <i class="fas fa-play"></i>
               </div>
           </div>`
        : `<div class="drama-poster placeholder" style="background: ${gradients[gradientIndex]}">
               <div class="play-icon">
                   <i class="fas fa-play"></i>
               </div>
           </div>`;

    card.innerHTML = `
        ${posterHTML}
        <div class="drama-info">
            <h3 class="drama-title">${drama.title}</h3>
            <p class="drama-number">#${drama.id}</p>
        </div>
    `;

    return card;
}

// Open drama modal
function openDramaModal(drama, language) {
    const modal = document.getElementById('dramaModal');
    const languageNames = {
        korean: '🇰🇷 Korean Drama',
        chinese: '🇨🇳 Chinese Drama',
        thai: '🇹🇭 Thai Drama',
        japanese: '🇯🇵 Japanese Drama'
    };

    // Use custom description if available, otherwise generate generic one
    const description = drama.description || getDramaDescription(drama.title, drama.genre, drama.year);

    // Populate modal
    document.getElementById('modalTitle').textContent = drama.title;
    document.getElementById('modalLanguage').textContent = languageNames[language];
    document.getElementById('modalDescription').textContent = description;
    document.getElementById('modalGenre').textContent = drama.genre;
    document.getElementById('modalYear').textContent = drama.year;

    // Set Poster and Background
    const modalPoster = document.getElementById('modalPoster');
    const modalContent = document.querySelector('.modal-content');

    if (drama.poster) {
        modalContent.style.setProperty('--modal-bg-image', `url('${drama.poster}')`);
    } else {
        modalContent.style.setProperty('--modal-bg-image', 'none');
        modalContent.style.background = 'var(--netflix-gray)'; // Fallback
    }

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('dramaModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking ESC
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Get drama description
function getDramaDescription(title, genre, year) {
    // Generate description based on genre
    const genreDescriptions = {
        'Romance': 'A heartwarming romance that will make you believe in love again.',
        'Comedy': 'A hilarious comedy filled with laughter and unforgettable moments.',
        'Thriller': 'An edge-of-your-seat thriller that will keep you guessing until the end.',
        'Fantasy': 'A magical fantasy adventure that will transport you to another world.',
        'BL': 'A beautiful love story that celebrates diversity and acceptance.',
        'Historical': 'A captivating historical drama with stunning costumes and sets.',
        'Medical': 'An inspiring medical drama about dedication and saving lives.',
        'Crime': 'A gripping crime drama with complex mysteries and investigations.',
        'Action': 'An action-packed series with thrilling fight sequences and stunts.',
        'Horror': 'A spine-chilling horror series that will give you sleepless nights.',
        'Esports': 'An exciting esports drama about competition and teamwork.',
        'Music': 'A melodious drama featuring music, passion, and dreams.',
        'Youth': 'A coming-of-age story about friendship, first love, and growing up.'
    };

    // Find matching genre keyword
    for (const [key, value] of Object.entries(genreDescriptions)) {
        if (genre.includes(key)) {
            return `${value} "${title}" is a ${genre.toLowerCase()} drama from ${year}. This series has captured hearts with its compelling storyline, amazing cast, and unforgettable moments. A must-watch for all drama enthusiasts!`;
        }
    }

    return `"${title}" is a captivating ${genre.toLowerCase()} drama that offers an entertaining and engaging viewing experience. With its stellar cast and well-crafted story, this series is perfect for drama lovers looking for quality entertainment!`;
}

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();

    if (searchTerm === '') {
        // Show all dramas
        document.querySelectorAll('.drama-card').forEach(card => {
            card.style.display = 'block';
        });
        updateSectionVisibility();
        return;
    }

    // Filter dramas
    document.querySelectorAll('.drama-card').forEach(card => {
        const title = card.querySelector('.drama-title').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

    updateSectionVisibility();
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe drama cards
setTimeout(() => {
    document.querySelectorAll('.drama-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        observer.observe(card);
    });
}, 100);

// Theme Toggle
document.getElementById('themeToggle').addEventListener('click', function () {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');

    // Update icon
    this.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

    // Save preference
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Load saved theme on page load
window.addEventListener('DOMContentLoaded', function () {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        document.getElementById('themeToggle').innerHTML = '<i class="fas fa-sun"></i>';
    }

    // Initialize hero slider
    initHeroSlider();
});

// Hero Slider - Auto scroll through backgrounds
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    // Change slide every 3 seconds
    setInterval(nextSlide, 3000);
}
