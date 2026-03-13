// Booking System Logic (Local Storage) - Using keys from utils.js

const bookingForm = document.getElementById('bookingForm');
const venueSelect = document.getElementById('venueSelect');
const sportSelect = document.getElementById('sportSelect');
const bookingDate = document.getElementById('bookingDate');
const timeSlots = document.querySelectorAll('.time-slot');
const bookingSummary = document.getElementById('bookingSummary');
const pricePerHourEl = document.getElementById('pricePerHour');
const totalPriceEl = document.getElementById('totalPrice');
const mapPreview = document.getElementById('mapPreview');
const mapFrame = document.getElementById('mapFrame');

let selectedTime = null;
let currentPrice = 0;

// Get current user
const user = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));

// Set minimum date to today
const today = new Date().toISOString().split('T')[0];
bookingDate.setAttribute('min', today);

// Handle URL parameters
const urlParams = new URLSearchParams(window.location.search);
const venueId = urlParams.get('venue');

if (venueId) {
    const venue = window.VENUES.find(v => v.id == venueId);
    if (venue) {
        venueSelect.value = venue.name;
        updateVenueDetails();
    }
}

// Time Slot Selection
timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
        if (slot.classList.contains('disabled')) return;
        timeSlots.forEach(s => s.classList.remove('selected'));
        slot.classList.add('selected');
        selectedTime = slot.dataset.time;
        updateSummary();
    });
});

// Update Details on Venue Change
venueSelect.addEventListener('change', updateVenueDetails);

function updateVenueDetails() {
    const venue = window.VENUES.find(v => v.name === venueSelect.value);
    
    if (venue) {
        currentPrice = venue.price;
        mapFrame.src = venue.map;
        mapPreview.style.display = 'block';
    } else {
        currentPrice = 0;
        mapPreview.style.display = 'none';
        mapFrame.src = '';
    }
    updateSummary();
}

function updateSummary() {
    if (venueSelect.value && selectedTime) {
        bookingSummary.style.display = 'block';
        pricePerHourEl.textContent = `LKR ${currentPrice}`;
        totalPriceEl.textContent = `LKR ${currentPrice}`;
    } else {
        bookingSummary.style.display = 'none';
    }
}

// Check Availability (Double Booking Prevention)
bookingDate.addEventListener('change', checkAvailability);
venueSelect.addEventListener('change', checkAvailability);

function checkAvailability() {
    if (!venueSelect.value || !bookingDate.value) return;

    timeSlots.forEach(slot => {
        slot.classList.remove('disabled');
        slot.classList.remove('selected');
        slot.title = "";
    });
    selectedTime = null;
    updateSummary();

    const allBookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
    const busySlots = allBookings.filter(b => b.venue === venueSelect.value && b.date === bookingDate.value);
    
    busySlots.forEach(booking => {
        const slot = Array.from(timeSlots).find(s => s.dataset.time === booking.time);
        if (slot) {
            slot.classList.add('disabled');
            slot.title = "Already booked";
        }
    });
}

// Submit Booking
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (!user) {
        showToast("Please login to book a venue.", 'error');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }

    if (!selectedTime) {
        showToast("Please select a time slot.", 'error');
        return;
    }

    const allBookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
    
    // Final double-booking check
    const isTaken = allBookings.some(b => 
        b.venue === venueSelect.value && 
        b.date === bookingDate.value && 
        b.time === selectedTime
    );

    if (isTaken) {
        showToast("Sorry, this slot was just booked by someone else.", 'error');
        checkAvailability();
        return;
    }

    const newBooking = {
        id: 'book_' + Date.now(),
        userId: user.uid,
        venue: venueSelect.value,
        sport: sportSelect.value,
        date: bookingDate.value,
        time: selectedTime,
        price: currentPrice,
        status: 'Confirmed',
        createdAt: new Date().toISOString()
    };

    allBookings.push(newBooking);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(allBookings));
    
    showToast("Booking Confirmed!");
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
});
