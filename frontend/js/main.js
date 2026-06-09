// College Event Management System - Main JavaScript

// Sample event data
const eventsData = [
    {
        id: 1,
        name: 'Annual Cultural Festival',
        category: 'cultural',
        date: '2026-06-15',
        time: '10:00 AM',
        location: 'Main Auditorium',
        capacity: 500,
        registered: 500,
        description: 'Join us for an amazing cultural celebration'
    },
    {
        id: 2,
        name: 'Inter-College Sports Meet',
        category: 'sports',
        date: '2026-06-20',
        time: '9:00 AM',
        location: 'Sports Complex',
        capacity: 1000,
        registered: 1000,
        description: 'Compete with colleges across the region'
    },
    {
        id: 3,
        name: 'Web Development Workshop',
        category: 'technical',
        date: '2026-06-25',
        time: '2:00 PM',
        location: 'Lab 201',
        capacity: 60,
        registered: 60,
        description: 'Learn modern web development techniques'
    },
    {
        id: 4,
        name: 'Entrepreneurship Seminar',
        category: 'academic',
        date: '2026-07-01',
        time: '11:00 AM',
        location: 'Conference Hall',
        capacity: 200,
        registered: 150,
        description: 'Expert talks on starting your own business'
    },
    {
        id: 5,
        name: 'Annual Picnic',
        category: 'social',
        date: '2026-07-10',
        time: '8:00 AM',
        location: 'Green Valley Resort',
        capacity: 300,
        registered: 250,
        description: 'Relax and enjoy with your college friends'
    }
];

// Emoji mapping for categories
const categoryEmojis = {
    cultural: '🎭',
    sports: '⚽',
    technical: '💻',
    academic: '📚',
    social: '🎉'
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadEvents();
});

// Load and display events
function loadEvents(filterCategory = '') {
    const container = document.getElementById('events-container');
    container.innerHTML = '';

    const filteredEvents = filterCategory 
        ? eventsData.filter(e => e.category === filterCategory)
        : eventsData;

    if (filteredEvents.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No events found in this category.</p>';
        return;
    }

    filteredEvents.forEach(event => {
        const eventCard = createEventCard(event);
        container.appendChild(eventCard);
    });
}

// Create event card element
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    
    const emoji = categoryEmojis[event.category] || '🎉';
    const capacityPercentage = (event.registered / event.capacity) * 100;
    const isFull = capacityPercentage === 100;
    
    card.innerHTML = `
        <div class="event-image">${emoji}</div>
        <div class="event-details">
            <h3>${event.name}</h3>
            <p class="event-category">${event.category}</p>
            <p class="event-date">📅 ${event.date} | ${event.time}</p>
            <p class="event-location">📍 ${event.location}</p>
            <p class="event-capacity">Capacity: ${event.registered}/${event.capacity}</p>
            <button class="register-btn" onclick="registerEvent(${event.id})" ${isFull ? 'disabled' : ''}>
                ${isFull ? 'Event Full' : 'Register Now'}
            </button>
        </div>
    `;
    
    return card;
}

// Filter events by category
function filterEvents() {
    const categoryFilter = document.getElementById('category-filter').value;
    loadEvents(categoryFilter);
}

// Register for an event
function registerEvent(eventId) {
    const event = eventsData.find(e => e.id === eventId);
    if (event) {
        alert(`Successfully registered for: ${event.name}\n\nEvent Date: ${event.date}\nLocation: ${event.location}\n\nA confirmation email has been sent to your email address.`);
    }
}

// Scroll to events section
function scrollToEvents() {
    document.getElementById('events').scrollIntoView({ behavior: 'smooth' });
}

// Add event listener for smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#logout') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
