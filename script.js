// Destinations data
const destinations = [
  {
    id: 'kerala',
    name: 'Alleppey',
    country: 'Kerala, India',
    image: 'https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg',
    gallery: [
      'https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg',
      'https://images.pexels.com/photos/2780309/pexels-photo-2780309.jpeg',
      'https://images.pexels.com/photos/3370598/pexels-photo-3370598.jpeg',
      'https://images.pexels.com/photos/17545322/pexels-photo-17545322.jpeg'
    ],
    visited: 'December 2023',
    description: 'Venice of the East with serene backwaters, traditional houseboats, and lush coconut groves creating a tranquil paradise.',
    facts: [
      'Known as the Venice of the East',
      'Famous for traditional houseboat cruises',
      'Home to unique backwater ecosystem with coconut lagoons'
    ],
    coordinates: { lat: 9.4981, lng: 76.3388 },
    memories: [
      'Floating through peaceful backwaters on a traditional kettuvallam houseboat',
      'Watching fishermen cast their nets at golden hour',
      'Savoring authentic Kerala fish curry with fresh coconut rice'
    ]
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    country: 'Rajasthan, India',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      'https://images.pexels.com/photos/797824/pexels-photo-797824.jpeg',
      'https://images.pexels.com/photos/784879/pexels-photo-784879.jpeg',
      'https://images.pexels.com/photos/2870167/pexels-photo-2870167.jpeg'
    ],
    visited: 'February 2024',
    description: 'The Pink City of India, where majestic palaces, vibrant bazaars, and rich Rajasthani culture create an unforgettable royal experience.',
    facts: [
      'Known as the Pink City due to its distinctive colored buildings',
      'Home to the magnificent Amber Fort and City Palace',
      'Famous for traditional handicrafts, jewelry, and textiles'
    ],
    coordinates: { lat: 26.9124, lng: 75.7873 },
    memories: [
      'Exploring the magnificent Amber Fort at sunrise',
      'Shopping for colorful textiles and jewelry in Johari Bazaar',
      'Watching traditional Rajasthani folk dance at City Palace'
    ]
  },
  {
    id: 'ladakh',
    name: 'Leh',
    country: 'Ladakh, India',
    image: 'https://images.pexels.com/photos/32885140/pexels-photo-32885140.jpeg',
    gallery: [
      'https://images.pexels.com/photos/32885140/pexels-photo-32885140.jpeg',
      'https://images.pexels.com/photos/5201029/pexels-photo-5201029.jpeg',
      'https://images.pexels.com/photos/6576294/pexels-photo-6576294.jpeg',
      'https://images.pexels.com/photos/3392154/pexels-photo-3392154.jpeg'
    ],
    visited: 'June 2023',
    description: 'Land of high passes with breathtaking Himalayan landscapes, ancient monasteries, and pristine mountain lakes.',
    facts: [
      'Known as Little Tibet for its Buddhist culture',
      'Home to some of the world\'s highest motorable roads',
      'Features stunning high-altitude desert landscapes'
    ],
    coordinates: { lat: 34.1526, lng: 77.5771 },
    memories: [
      'Witnessing sunrise over the majestic Pangong Tso lake',
      'Exploring ancient Hemis Monastery with prayer flags fluttering',
      'Riding through Khardung La, one of the world\'s highest motorable passes'
    ]
  },
  {
    id: 'goa',
    name: 'Goa',
    country: 'Goa, India',
    image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg',
    gallery: [
      'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg',
      'https://images.pexels.com/photos/1450340/pexels-photo-1450340.jpeg',
      'https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg',
      'https://images.pexels.com/photos/1450361/pexels-photo-1450361.jpeg'
    ],
    visited: 'March 2024',
    description: 'Coastal paradise with golden beaches, Portuguese colonial architecture, and vibrant nightlife blending Indian and European cultures.',
    facts: [
      'Former Portuguese colony with unique Indo-Portuguese architecture',
      'Famous for its pristine beaches and seafood cuisine',
      'Home to beautiful colonial churches and spice plantations'
    ],
    coordinates: { lat: 15.2993, lng: 74.1240 },
    memories: [
      'Watching spectacular sunset at Anjuna Beach with live music',
      'Exploring the historic Basilica of Bom Jesus in Old Goa',
      'Savoring fresh seafood and feni at a beachside shack'
    ]
  }
];

// Quotes about India
const quotes = [
  "India is the cradle of the human race, the birthplace of human speech, the mother of history.",
  "We owe a lot to the Indians, who taught us how to count, without which no worthwhile scientific discovery could have been made.",
  "India - The land of Vedas, the remarkable works contain not only religious ideas for a perfect life, but also facts which science has proved true.",
  "India is not just a geography or history. It is not only a nation, a country, a mere piece of land. It is something more: it is a metaphor, poetry, something invisible but very tangible.",
  "The real voyage of discovery consists not in seeking new landscapes, but in having new eyes to see India's timeless beauty."
];

// Global variables
let favorites = JSON.parse(localStorage.getItem('travelFavorites')) || [];
let currentQuote = 0;
let selectedDestination = null;

// DOM elements
const themeToggle = document.getElementById('themeToggle');
const header = document.getElementById('header');
const quoteText = document.getElementById('quoteText');
const destinationsGrid = document.getElementById('destinationsGrid');
const favoritesContent = document.getElementById('favoritesContent');
const noFavorites = document.getElementById('noFavorites');
const favoritesGrid = document.getElementById('favoritesGrid');
const destinationModal = document.getElementById('destinationModal');
const modalClose = document.getElementById('modalClose');
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxImage = document.getElementById('lightboxImage');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeTheme();
  initializeQuotes();
  renderDestinations();
  renderFavorites();
  initializeEventListeners();
  initializeScrollEffects();
});

// Theme functionality
function initializeTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// Quote functionality
function initializeQuotes() {
  updateQuote();
  setInterval(updateQuote, 4000);
}

function updateQuote() {
  quoteText.style.opacity = '0';
  
  setTimeout(() => {
    quoteText.textContent = `"${quotes[currentQuote]}"`;
    quoteText.style.opacity = '1';
    currentQuote = (currentQuote + 1) % quotes.length;
  }, 300);
}

// Render destinations
function renderDestinations() {
  destinationsGrid.innerHTML = '';
  
  destinations.forEach((destination, index) => {
    const card = createDestinationCard(destination, index);
    destinationsGrid.appendChild(card);
  });
}

function createDestinationCard(destination, index) {
  const card = document.createElement('div');
  card.className = 'destination-card';
  card.style.animationDelay = `${index * 150}ms`;
  
  const isFavorited = favorites.includes(destination.id);
  
  card.innerHTML = `
    <div class="destination-image-container">
      <img src="${destination.image}" alt="${destination.name}" class="destination-image">
      <div class="destination-overlay"></div>
      <button class="favorite-btn" data-id="${destination.id}">
        <svg class="heart-icon ${isFavorited ? 'favorited' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
      <div class="destination-info">
        <h3 class="destination-name">${destination.name}</h3>
        <p class="destination-location">
          <svg class="location-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          ${destination.country}
        </p>
      </div>
    </div>
    <div class="destination-content">
      <div class="destination-date">
        <svg class="calendar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        ${destination.visited}
      </div>
      <p class="destination-description">${destination.description}</p>
    </div>
  `;
  
  // Add click event to open modal
  card.addEventListener('click', (e) => {
    if (!e.target.closest('.favorite-btn')) {
      openDestinationModal(destination);
    }
  });
  
  // Add favorite button event
  const favoriteBtn = card.querySelector('.favorite-btn');
  favoriteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(destination.id);
  });
  
  return card;
}

// Favorites functionality
function toggleFavorite(destinationId) {
  const index = favorites.indexOf(destinationId);
  
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(destinationId);
  }
  
  localStorage.setItem('travelFavorites', JSON.stringify(favorites));
  renderDestinations();
  renderFavorites();
}

function renderFavorites() {
  const favoriteDestinations = destinations.filter(dest => favorites.includes(dest.id));
  
  if (favoriteDestinations.length === 0) {
    noFavorites.style.display = 'block';
    favoritesGrid.style.display = 'none';
  } else {
    noFavorites.style.display = 'none';
    favoritesGrid.style.display = 'grid';
    
    favoritesGrid.innerHTML = '';
    favoriteDestinations.forEach(destination => {
      const card = createFavoriteCard(destination);
      favoritesGrid.appendChild(card);
    });
  }
}

function createFavoriteCard(destination) {
  const card = document.createElement('div');
  card.className = 'favorite-card';
  
  card.innerHTML = `
    <img src="${destination.image}" alt="${destination.name}" class="favorite-image">
    <div class="favorite-info">
      <h3 class="favorite-name">${destination.name}</h3>
      <p class="favorite-location">${destination.country}</p>
    </div>
    <svg class="favorite-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
  `;
  
  card.addEventListener('click', () => {
    openDestinationModal(destination);
  });
  
  return card;
}

// Modal functionality
function openDestinationModal(destination) {
  selectedDestination = destination;
  
  // Populate modal content
  document.getElementById('modalImage').src = destination.image;
  document.getElementById('modalTitle').textContent = destination.name;
  document.getElementById('modalLocationText').textContent = destination.country;
  document.getElementById('modalDescription').textContent = destination.description;
  document.getElementById('visitDateText').textContent = `Visited in ${destination.visited}`;
  
  // Populate facts
  const factsList = document.getElementById('modalFacts');
  factsList.innerHTML = '';
  destination.facts.forEach(fact => {
    const li = document.createElement('li');
    li.textContent = fact;
    factsList.appendChild(li);
  });
  
  // Populate memories
  const memoriesContainer = document.getElementById('modalMemories');
  memoriesContainer.innerHTML = '';
  destination.memories.forEach(memory => {
    const memoryDiv = document.createElement('div');
    memoryDiv.className = 'memory-item';
    memoryDiv.textContent = memory;
    memoriesContainer.appendChild(memoryDiv);
  });
  
  // Populate gallery
  const gallery = document.getElementById('modalGallery');
  gallery.innerHTML = '';
  destination.gallery.forEach(image => {
    const img = document.createElement('img');
    img.src = image;
    img.alt = `${destination.name} gallery`;
    img.className = 'gallery-image';
    img.addEventListener('click', () => openLightbox(image));
    gallery.appendChild(img);
  });
  
  // Show modal
  destinationModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeDestinationModal() {
  destinationModal.classList.remove('active');
  document.body.style.overflow = '';
  selectedDestination = null;
}

// Lightbox functionality
function openLightbox(imageSrc) {
  lightboxImage.src = imageSrc;
  lightbox.classList.add('active');
}

function closeLightbox() {
  lightbox.classList.remove('active');
  lightboxImage.src = '';
}

// Scroll effects
function initializeScrollEffects() {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Header background on scroll
    if (scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Parallax effect for hero background
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
      heroBg.style.transform = `scale(1.1) translateY(${scrollY * 0.5}px)`;
    }
    
    // Animate destination cards on scroll
    const cards = document.querySelectorAll('.destination-card');
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (isVisible && !card.classList.contains('animated')) {
        card.classList.add('animated');
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }
    });
  });
}

// Event listeners
function initializeEventListeners() {
  // Theme toggle
  themeToggle.addEventListener('click', toggleTheme);
  
  // Modal close
  modalClose.addEventListener('click', closeDestinationModal);
  destinationModal.addEventListener('click', (e) => {
    if (e.target === destinationModal) {
      closeDestinationModal();
    }
  });
  
  // Lightbox close
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Keyboard events
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('active')) {
        closeLightbox();
      } else if (destinationModal.classList.contains('active')) {
        closeDestinationModal();
      }
    }
  });
  
  // Smooth scrolling for navigation links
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
}

// Utility functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}