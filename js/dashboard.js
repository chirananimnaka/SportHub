// Dashboard Logic - Using keys from utils.js

const userNameEl = document.getElementById('userName');
const userEmailEl = document.getElementById('userEmail');
const userInitialEl = document.getElementById('userInitial');
const logoutBtn = document.getElementById('logoutBtn');
const bookingsList = document.getElementById('bookingsList');
const totalBookingsEl = document.getElementById('totalBookings');
const upcomingMatchesEl = document.getElementById('upcomingMatches');

// Get current user
const user = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));

if (user) {
    userNameEl.textContent = user.fullName.split(' ')[0];
    userEmailEl.textContent = user.email;
    userInitialEl.textContent = user.fullName.charAt(0).toUpperCase();
    loadBookings(user.uid);
} else {
    window.location.href = 'login.html';
}

// Logout
if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem(CURRENT_USER_KEY);
        window.location.href = 'login.html';
    });
}

// Load Bookings
function loadBookings(uid) {
    const allBookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
    const userBookings = allBookings.filter(b => b.userId === uid).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (userBookings.length === 0) {
        bookingsList.innerHTML = '<div style="opacity: 0.5; grid-column: 1/-1;">No bookings found yet. Start by booking a venue!</div>';
        totalBookingsEl.textContent = '0';
        upcomingMatchesEl.textContent = '0';
        return;
    }

    bookingsList.innerHTML = '';
    let upcoming = 0;
    const now = new Date();

    userBookings.forEach((booking) => {
        const bookingDate = new Date(booking.date);
        if (bookingDate >= now) upcoming++;

        const card = document.createElement('div');
        card.className = 'venue-card animate-up';
        card.innerHTML = `
            <div class="venue-info">
                <div class="venue-name">${booking.venue}</div>
                <div class="venue-meta">
                    <span><i class="fas fa-volleyball"></i> ${booking.sport}</span>
                    <span><i class="fas fa-calendar"></i> ${booking.date}</span>
                </div>
                <div class="venue-meta">
                    <span><i class="fas fa-clock"></i> ${booking.time}</span>
                    <span class="venue-price">LKR ${booking.price}</span>
                </div>
                <div class="venue-meta" style="margin-top: 1rem;">
                    <span style="color: ${bookingDate >= now ? '#00e676' : '#a0a0a0'}">
                        ${bookingDate >= now ? 'Upcoming' : 'Completed'}
                    </span>
                </div>
                ${bookingDate >= now ? `<button class="book-now-btn" style="border-color: #ff5252; color: #ff5252;" onclick="cancelBooking('${booking.id}')">Cancel Booking</button>` : ''}
            </div>
        `;
        bookingsList.appendChild(card);
    });

    totalBookingsEl.textContent = userBookings.length;
    upcomingMatchesEl.textContent = upcoming;
    
    // Trigger animation
    if (window.observeNewElements) window.observeNewElements();
}

// Cancel Booking
window.cancelBooking = function(id) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        let allBookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
        allBookings = allBookings.filter(b => b.id !== id);
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(allBookings));
        showToast('Booking cancelled successfully.');
        loadBookings(user.uid);
    }
};
