/* =====================================================
   WANDERLUST TRAVEL — MAIN JS
   Libraries: AOS, Glide.js, Leaflet.js, Chart.js
   All JavaScript logic in this external file
   ===================================================== */

/* ---- Wait for DOM to be fully loaded ---- */
document.addEventListener('DOMContentLoaded', function () {

    /* ===========================================
       1. AOS — Animate On Scroll
       =========================================== */
    AOS.init({
        duration: 800,
        offset: 80,
        once: true,
        easing: 'ease-out-cubic'
    });


    /* ===========================================
       2. GLIDE.JS — Destination Carousel
       =========================================== */
    var glideEl = document.getElementById('destinationSlider');

    if (glideEl) {
        var glide = new Glide('#destinationSlider', {
            type: 'carousel',
            autoplay: 4000,
            hoverpause: true,
            animationDuration: 600,
            perView: 3,
            gap: 24,
            breakpoints: {
                1024: { perView: 2 },
                640: { perView: 1 }
            }
        });
        glide.mount();
    }


    /* ===========================================
       3. LEAFLET.JS — Interactive Destination Map
       =========================================== */
    var mapEl = document.getElementById('travel-map');

    if (mapEl && !mapEl._leaflet_id) {
        var map = L.map('travel-map', {
            center: [20, 10],
            zoom: 2,
            scrollWheelZoom: false
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18
        }).addTo(map);

        /* Custom orange dot marker */
        var customIcon = L.divIcon({
            className: '',
            html: '<div style="background:#e8622a;width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.4);"></div>',
            iconSize: [16, 16],
            iconAnchor: [8, 8],
            popupAnchor: [0, -12]
        });

        /* Destination data */
        var destinations = [
            { name: 'Santorini, Greece',      lat: 36.3932,  lng: 25.4615,   description: 'Iconic white architecture and stunning Aegean sunsets.',      price: 'From $1,299' },
            { name: 'Patagonia, Chile',        lat: -51.6330, lng: -72.8892,  description: 'Wild glaciers, lakes, and dramatic granite peaks.',            price: 'From $2,199' },
            { name: 'Kyoto, Japan',            lat: 35.0116,  lng: 135.7681,  description: 'Ancient temples, bamboo forests, and tea culture.',            price: 'From $1,799' },
            { name: 'Venice, Italy',           lat: 45.4408,  lng: 12.3155,   description: 'Romantic canals and Renaissance art at every corner.',         price: 'From $1,499' },
            { name: 'Banff, Canada',           lat: 51.1784,  lng: -115.5708, description: 'Turquoise lakes and towering peaks in the Rockies.',           price: 'From $1,099' },
            { name: 'Marrakech, Morocco',      lat: 31.6295,  lng: -7.9811,   description: 'Vibrant souks, riads, and Sahara desert adventures.',          price: 'From $899'  },
            { name: 'Bali, Indonesia',         lat: -8.3405,  lng: 115.0920,  description: 'Lush rice terraces, temples, and world-class surf.',           price: 'From $1,199' },
            { name: 'Queenstown, New Zealand', lat: -45.0312, lng: 168.6626,  description: 'Adventure capital of the world — bungee, ski, fjords.',        price: 'From $2,499' }
        ];

        /* Add marker + popup for each destination */
        destinations.forEach(function (dest) {
            var popupContent =
                '<div style="font-family:system-ui,sans-serif;line-height:1.5;">' +
                '<strong style="color:#1a1a2e;font-size:1rem;">' + dest.name + '</strong>' +
                '<p style="color:#555;font-size:0.85rem;margin:0.4rem 0;">' + dest.description + '</p>' +
                '<span style="color:#e8622a;font-weight:700;font-size:0.9rem;">' + dest.price + '</span>' +
                '</div>';

            L.marker([dest.lat, dest.lng], { icon: customIcon })
                .addTo(map)
                .bindPopup(popupContent, { maxWidth: 220 });
        });
    }


    /* ===========================================
       4. CHART.JS — Doughnut + Bar Chart
       =========================================== */

    /* 4a. Doughnut chart — bookings by region */
    var regionCanvas = document.getElementById('regionChart');

    if (regionCanvas) {
        new Chart(regionCanvas.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Europe', 'Asia', 'Americas', 'Africa', 'Oceania'],
                datasets: [{
                    data: [38, 27, 20, 10, 5],
                    backgroundColor: ['#e8622a', '#0f3460', '#e94560', '#16213e', '#1a7abf'],
                    borderWidth: 2,
                    borderColor: '#f8f9fa',
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 16, font: { size: 12 } }
                    }
                }
            }
        });
    }

    /* 4b. Bar chart — monthly bookings trend */
    var monthlyCanvas = document.getElementById('monthlyChart');

    if (monthlyCanvas) {
        new Chart(monthlyCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Bookings (2024)',
                    data: [320, 280, 460, 510, 720, 940, 1100, 1250, 870, 640, 480, 390],
                    backgroundColor: 'rgba(232, 98, 42, 0.75)',
                    borderColor: '#e8622a',
                    borderWidth: 1,
                    borderRadius: 6,
                    hoverBackgroundColor: '#e8622a'
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { size: 11 } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 11 } }
                    }
                }
            }
        });
    }


    /* ===========================================
       NAVBAR — Scroll behaviour + Mobile toggle
       =========================================== */
    var header = document.querySelector('.site-header');
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            navLinks.classList.toggle('open');
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
            });
        });
    }


    /* ===========================================
       ANIMATED STAT COUNTERS
       =========================================== */
    var statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(el) {
        var target = parseInt(el.getAttribute('data-target'), 10);
        var duration = 1800;
        var step = target / (duration / 16);
        var current = 0;

        var timer = setInterval(function () {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = Math.floor(current).toLocaleString();
        }, 16);
    }

    if (statNumbers.length > 0) {
        var counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(function (num) {
            counterObserver.observe(num);
        });
    }


    /* ===========================================
       CONTACT FORM — Validation
       =========================================== */
    var contactForm = document.getElementById('contactForm');
    var formNote = document.getElementById('formNote');

    if (contactForm && formNote) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = document.getElementById('fullName').value.trim();
            var email = document.getElementById('email').value.trim();
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name) {
                formNote.textContent = 'Please enter your full name.';
                formNote.style.color = '#e94560';
                return;
            }

            if (!email || !emailPattern.test(email)) {
                formNote.textContent = 'Please enter a valid email address.';
                formNote.style.color = '#e94560';
                return;
            }

            formNote.textContent = 'Thank you! We will be in touch shortly.';
            formNote.style.color = '#2ecc71';
            contactForm.reset();
        });
    }

}); /* end DOMContentLoaded */