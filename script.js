// Bike Data
const bikes = [
    {
        id: 1,
        name: "Ducati Panigale V4",
        category: "sports",
        price: "$24,000",
        engine: "1103 cc",
        power: "214 HP",
        mileage: "15 km/l",
        image: "assets/images/curr_bike.png",
        description: "The Panigale V4 is a biology of technology. It is the closest thing to a MotoGP bike that you can buy for the road."
    },
    {
        id: 2,
        name: "Kawasaki Ninja H2",
        category: "sports",
        price: "$30,000",
        engine: "998 cc",
        power: "228 HP",
        mileage: "12 km/l",
        image: "assets/images/curr_bike.png",
        description: "A supercharged engineering marvel that redefines speed and performance on two wheels."
    },
    {
        id: 3,
        name: "Harley Davidson Iron 883",
        category: "cruiser",
        price: "$11,000",
        engine: "883 cc",
        power: "51 HP",
        mileage: "20 km/l",
        image: "assets/images/curr_bike.png",
        description: "Raw, blacked-out, stripped-down custom style. An original icon of the Harley-Davidson Dark Custom style."
    },
    {
        id: 4,
        name: "Indian Scout Bobber",
        category: "cruiser",
        price: "$13,000",
        engine: "1133 cc",
        power: "100 HP",
        mileage: "18 km/l",
        image: "assets/images/curr_bike.png",
        description: "Strip it down. Black it out. The Scout Bobber is a modern take on the iconic bobber style."
    },
    {
        id: 5,
        name: "Triumph Thruxton RS",
        category: "cafe",
        price: "$16,500",
        engine: "1200 cc",
        power: "103 HP",
        mileage: "22 km/l",
        image: "assets/images/curr_bike.png",
        description: "The legend evolves. The Thruxton RS combines pure cafe racer DNA with modern capability."
    },
    {
        id: 6,
        name: "BMW C 400 GT",
        category: "scooter",
        price: "$8,500",
        engine: "350 cc",
        power: "34 HP",
        mileage: "28 km/l",
        image: "assets/images/curr_bike.png",
        description: "The urban mobility solution that doesn't compromise on comfort or dynamics."
    }
];

// DOM Elements
const bikeGrid = document.querySelector('.bikes-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.querySelector('.modal');
const closeModalBtn = document.querySelector('.close-modal');
const navToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('nav ul');
const header = document.querySelector('header');

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    renderBikes('all');
    setupIntersectionObserver();
});

// Render Bikes
function renderBikes(category) {
    bikeGrid.innerHTML = '';

    // Filter logic
    const filteredBikes = category === 'all'
        ? bikes
        : bikes.filter(bike => bike.category === category);

    // Animation delay helper
    let delay = 0;

    filteredBikes.forEach(bike => {
        const card = document.createElement('div');
        card.classList.add('bike-card');
        card.style.animation = `fadeInUp 0.5s ease forwards ${delay}s`;
        card.style.opacity = '0'; // Start hidden for animation
        delay += 0.1;

        card.innerHTML = `
            <div class="bike-image">
                <img src="${bike.image}" alt="${bike.name}">
            </div>
            <div class="bike-info">
                <h3>${bike.name}</h3>
                <div class="specs">
                    <span><i class="fas fa-bolt"></i> ${bike.engine}</span>
                    <span><i class="fas fa-gas-pump"></i> ${bike.mileage}</span>
                </div>
                <div class="price">${bike.price}</div>
                <div class="card-footer">
                    <span class="view-btn" onclick="openModal(${bike.id})">View Details <i class="fas fa-arrow-right"></i></span>
                </div>
            </div>
        `;
        bikeGrid.appendChild(card);
    });
}

// Filter Event Listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');
        renderBikes(category);
    });
});

// Modal Login
function openModal(id) {
    const bike = bikes.find(b => b.id === id);
    if (!bike) return;

    // Populate Modal
    document.getElementById('modal-img').src = bike.image;
    document.getElementById('modal-title').textContent = bike.name;
    document.getElementById('modal-price').textContent = bike.price;
    document.getElementById('modal-desc').textContent = bike.description;

    // Update specs in modal
    const detailsGrid = document.querySelector('.modal-info-grid');
    detailsGrid.innerHTML = `
        <div class="spec-item"><span>Engine</span><span>${bike.engine}</span></div>
        <div class="spec-item"><span>Power</span><span>${bike.power}</span></div>
        <div class="spec-item"><span>Mileage</span><span>${bike.mileage}</span></div>
        <div class="spec-item"><span>Category</span><span style="text-transform: capitalize">${bike.category}</span></div>
    `;

    // Show Modal
    modal.style.display = 'flex';
    // Small timeout for transition
    setTimeout(() => modal.classList.add('active'), 10);
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// Close Modal
function closeModal() {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Mobile Navigation
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon based on state
    const icon = navToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when link is clicked
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.querySelector('i').classList.remove('fa-times');
        navToggle.querySelector('i').classList.add('fa-bars');
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
        header.style.padding = '0 30px';
    } else {
        header.style.background = 'rgba(5, 5, 5, 0.9)';
        header.style.padding = '0 50px';
    }
});

// Intersection Observer for Scroll Animations
function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeInUp 0.8s ease forwards`;
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section-title, .about-content, .contact-container').forEach(el => {
        el.style.opacity = '0'; // Start hidden
        observer.observe(el);
    });
}

// Contact Form Handler
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.textContent;

    btn.textContent = 'Sending...';
    btn.style.opacity = '0.7';

    // Simulate API call
    setTimeout(() => {
        btn.textContent = 'Message Sent!';
        btn.style.backgroundColor = '#00c853';
        btn.style.borderColor = '#00c853';
        e.target.reset();

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
            btn.style.borderColor = '';
            btn.style.opacity = '1';
        }, 3000);
    }, 1500);
});

// Lightbox Logic
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(src) {
    if (window.innerWidth > 768) { // Only enable filters/lightbox on larger screens often, but here it's fine
        lightboxImg.src = src;
        lightbox.style.display = 'flex';
    }
}

// Close lightbox on click
if (lightbox) {
    lightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });
}

// Hero Image Slider
const heroImages = ['assets/images/hero.png', 'assets/images/curr_bike.png'];
let currentHeroImage = 0;
const heroSection = document.querySelector('.hero');

if (heroSection) {
    setInterval(() => {
        currentHeroImage = (currentHeroImage + 1) % heroImages.length;
        heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)), url('${heroImages[currentHeroImage]}')`;
    }, 5000);
}
