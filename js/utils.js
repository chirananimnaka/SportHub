// Local Storage Keys
const USERS_KEY = 'sport_hub_users';
const CURRENT_USER_KEY = 'sport_hub_current_user';
const BOOKINGS_KEY = 'sport_hub_bookings';

// Centralised Venues Data
window.VENUES = [
    {
        id: 1,
        name: "Colombo Sports Arena",
        city: "colombo",
        sport: "football",
        price: 2500,
        type: "outdoor",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800",
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3960.893114569429!2d79.859665714772!3d6.903333395011921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2596000000001%3a0xd6687000000000!2sSugathadasa%20Outdoor%20Stadium!5e0!3m2!1sen!2slk!4v1654876543210!5m2!1sen!2slk"
    },
    {
        id: 2,
        name: "Kandy Futsal Center",
        city: "kandy",
        sport: "futsal",
        price: 1800,
        type: "indoor",
        image: "https://images.unsplash.com/photo-1518091043644-c1d445bb5120?q=80&w=800",
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3957.511394121511!2d80.6214!3d7.2906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae366299b99453%3a0x28659d4c1b5a5b!2sBogambara%20Stadium!5e0!3m2!1sen!2slk!4v1654876543211!5m2!1sen!2slk"
    },
    {
        id: 3,
        name: "Galle Cricket Nets",
        city: "galle",
        sport: "cricket",
        price: 1500,
        type: "outdoor",
        image: "https://images.unsplash.com/photo-1589485273653-9730d9fd0ad0?q=80&w=800",
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3967.632298711651!2d80.21!3d6.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae173bb6ea8437%3a0x26c71500!2sGalle%20International%20Cricket%20Stadium!5e0!3m2!1sen!2slk!4v1654876543212!5m2!1sen!2slk"
    },
    {
        id: 4,
        name: "Jaffna Badminton Complex",
        city: "jaffna",
        sport: "badminton",
        price: 1200,
        type: "indoor",
        image: "https://images.unsplash.com/photo-1626225967045-9410f1352f75?q=80&w=800",
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3933.1!2d80.0!3d9.66!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afe51!2sDuraiappah%20Stadium!5e0!3m2!1sen!2slk!4v1654876543213!5m2!1sen!2slk"
    },
    {
        id: 25, // Updated ID to avoid confusion if needed
        name: "Negombo Tennis Club",
        city: "negombo",
        sport: "tennis",
        price: 2000,
        type: "outdoor",
        image: "https://images.unsplash.com/photo-1628133515829-30df5ca68997?q=80&w=800",
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3958.8!2d79.8!3d7.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2ee!2sNegombo%20Sports%20Complex!5e0!3m2!1sen!2slk!4v1654876543214!5m2!1sen!2slk"
    },
    {
        id: 6,
        name: "Metro Basketball Court",
        city: "colombo",
        sport: "basketball",
        price: 2200,
        type: "indoor",
        image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=800",
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3960.9!2d79.86!3d6.91!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae259!2sCR%20%26%20FC%20Grounds!5e0!3m2!1sen!2slk!4v1654876543215!5m2!1sen!2slk"
    }
];

// Helper to get data
function getLocalData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

// Helper to save data
function saveLocalData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Mock Firebase SDK behavior for compatibility
window.firebase = {
    auth: () => ({
        onAuthStateChanged: (callback) => {
            const user = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
            callback(user);
        },
        signOut: () => {
            localStorage.removeItem(CURRENT_USER_KEY);
            return Promise.resolve();
        }
    }),
    firestore: {
        FieldValue: {
            serverTimestamp: () => new Date().toISOString()
        }
    }
};

// Global Utility Functions
window.showToast = function(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}" style="color: ${type === 'success' ? 'var(--primary-color)' : '#ff5252'}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
};

// Global Animation Logic
const createObserver = () => {
    const observerOptions = { threshold: 0.1 };
    window.scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                window.scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-up').forEach(el => {
        window.scrollObserver.observe(el);
    });
};

document.addEventListener('DOMContentLoaded', createObserver);

window.observeNewElements = (selector = '.animate-up') => {
    if (window.scrollObserver) {
        document.querySelectorAll(selector).forEach(el => {
            if (!el.classList.contains('show')) window.scrollObserver.observe(el);
        });
    }
};
