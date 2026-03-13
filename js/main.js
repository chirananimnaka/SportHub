// Hero Slider Logic
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentSlide = 0;
let slideInterval;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function startSlideTimer() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetSlideTimer() {
    clearInterval(slideInterval);
    startSlideTimer();
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetSlideTimer();
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetSlideTimer();
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        resetSlideTimer();
    });
});

startSlideTimer();

// Initial Render
const venuesData = window.VENUES;

// Render Venues
const venuesGrid = document.getElementById('venuesGrid');
const sportTags = document.querySelectorAll('.sport-tag');
const searchInput = document.getElementById('searchVenue');
const cityFilter = document.getElementById('cityFilter');
const typeFilter = document.getElementById('typeFilter');

function renderVenues(data) {
    if (!venuesGrid) return;
    
    venuesGrid.innerHTML = '';
    
    if (data.length === 0) {
        venuesGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem;">No venues found matching your criteria.</div>';
        return;
    }

    data.forEach(venue => {
        const card = document.createElement('div');
        card.className = 'venue-card animate-up';
        card.innerHTML = `
            <img src="${venue.image}" alt="${venue.name}" class="venue-img" onerror="this.src='https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800'">
            <div class="venue-info">
                <div class="venue-name">${venue.name}</div>
                <div class="venue-meta">
                    <span><i class="fas fa-location-dot"></i> ${venue.city.charAt(0).toUpperCase() + venue.city.slice(1)}</span>
                    <a href="${venue.map}" target="_blank" style="color: var(--primary-color); font-size: 0.8rem; text-decoration: none;">
                        <i class="fas fa-map-marker-alt"></i> View Map
                    </a>
                </div>
                <div class="venue-meta">
                    <span><i class="fas fa-building"></i> ${venue.type.charAt(0).toUpperCase() + venue.type.slice(1)}</span>
                    <span class="venue-price">LKR ${venue.price}/hr</span>
                </div>
                <button class="book-now-btn" onclick="location.href='booking.html?venue=${venue.id}'">Book Now</button>
            </div>
        `;
        venuesGrid.appendChild(card);
    });
    
    // Trigger animation for new cards
    if (window.observeNewElements) window.observeNewElements();
}

// Filtering Logic
function filterVenues() {
    let filtered = venuesData;
    
    const activeSport = document.querySelector('.sport-tag.active').dataset.sport;
    if (activeSport !== 'all') {
        filtered = filtered.filter(v => v.sport === activeSport);
    }
    
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(v => v.name.toLowerCase().includes(searchTerm));
    }
    
    const city = cityFilter.value;
    if (city !== 'all') {
        filtered = filtered.filter(v => v.city === city);
    }
    
    const type = typeFilter.value;
    if (type !== 'all') {
        filtered = filtered.filter(v => v.type === type);
    }
    
    renderVenues(filtered);
}

// Event Listeners for Filters
sportTags.forEach(tag => {
    tag.addEventListener('click', () => {
        sportTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        filterVenues();
    });
});

if (searchInput) searchInput.addEventListener('input', filterVenues);
if (cityFilter) cityFilter.addEventListener('change', filterVenues);
if (typeFilter) typeFilter.addEventListener('change', filterVenues);

// Initial Render
renderVenues(venuesData);

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent! We will get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

function toggleTheme() {
    const body = document.body;
    const isLight = body.classList.contains('light-mode');
    
    // Add rotating class for animation
    themeToggle.classList.add('rotating');
    
    setTimeout(() => {
        if (isLight) {
            body.classList.remove('light-mode');
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.add('light-mode');
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        }
        themeToggle.classList.remove('rotating');
    }, 150);
}

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeIcon.className = 'fas fa-sun';
}
