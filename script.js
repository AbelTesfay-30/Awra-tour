// AWRA Ethiopian Tours - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Gallery image data structure
    const galleryImages = {
        'landscape': [
            'landscape/amazing-panorama-simien-mountains-national-600w-2431617449.jpg',
            'landscape/beautiful-highland-landscape-tigray-region-road-to-near-city-mekele-countryside-terraced-fields-ethiopia-africa-199094872.jpg',
            'landscape/blue_nile_2-1024x735.jpg',
            'landscape/caption.jpg',
            'landscape/Cover-image-1.png',
            'landscape/Ethiopia-landscape-2.jpg',
            'landscape/GDzmnHmXgAA47Tm.jpeg',
            'landscape/Gheralta-3.jpg',
            'landscape/img_4454_craigbeatty_iucn.png',
            'landscape/intro-1733758327.jpg',
            'landscape/iStock-672077498-680x382.jpg',
            'landscape/panorama-of-semien-mountains-and-valley-around-lalibela-ethiopia.jpg',
            'landscape/SANETTI-PLATEAUX-NYALA.jpg',
            'landscape/view-maria-korkor-church-down-valley-amazing-sunset-ethiopian-landscape-gheralta-mountains-ethiopia-162514697.jpg'
        ],
        'wildlife': [
            'wildlife/1redbilledfirefinch1.jpg',
            'wildlife/21805273385_9dafbe0f62_k-466x700.jpg',
            'wildlife/54.png',
            'wildlife/7.jpg',
            'wildlife/aardwolf-400x300.jpg',
            'wildlife/africa_ethiopia_white-cheeked_turaco_gallery.jpg',
            'wildlife/african-buffalos-ethiopia_small.jpg',
            'wildlife/awz07409-600_orig.jpg',
            'wildlife/Babile-Elephant.jpg',
            'wildlife/burchells-zebras-ethiopia_small.jpg',
            'wildlife/Ethiopia_Blog_Banner_narrow.jpg',
            'wildlife/Ethiopian_Birds_(5065699034).jpg',
            'wildlife/EthiopianWolf1.jpg',
            'wildlife/Harer-_Hayna-_man_Armaye_Ethiopia_Tours-400x400.jpg',
            'wildlife/image001.jpg',
            'wildlife/lesser-flamingo.jpg',
            'wildlife/male-gelada-baboon.jpg',
            'wildlife/Meneliks-Bushbuck.jpg',
            'wildlife/mg_2189-300x225.jpg',
            'wildlife/prince-ruspolis-turaco.jpg',
            'wildlife/rueppel\'s-vulture-ethiopia.jpg',
            'wildlife/sddefault.jpg',
            'wildlife/Spurfowl_harwoods-AR.jpg',
            'wildlife/Walia-ibex-nik-barrowx1200.jpg',
            'wildlife/Wattled-Ibis-Ethiopia-Nik-Borrow.jpg'
        ],
        'ethiopian people': [
            'ethiopian people/46088538515_0cdbbcb520_b.jpg.webp',
            'ethiopian people/53992c98d42a66e2ef891e71fd0f9e40_XL.jpg',
            'ethiopian people/53992c98d42a66e2ef891e71fd0f9e40_XL(0).jpg',
            'ethiopian people/Beautiful-Ethiopian-Women.jpg',
            'ethiopian people/ethiopian-people-gurage-girl-smiling.jpg',
            'ethiopian people/theethiopia.jpeg'
        ],
        'ethiopian dance': [
            'ethiopian dance/_104715742_et7.jpg',
            'ethiopian dance/_104731491_whatsappimage2018-12-08at08.29.17.jpg',
            'ethiopian dance/_104731826_et2.jpg',
            'ethiopian dance/0Q8A0974-3.jpg',
            'ethiopian dance/0Q8A0985.jpg',
            'ethiopian dance/0Q8A0985(0).jpg',
            'ethiopian dance/0Q8A1328-2.jpg',
            'ethiopian dance/bull-jumping-ceremony.jpg',
            'ethiopian dance/Eskista-Dance-718x718.jpg',
            'ethiopian dance/ethiopia-culture-1449698254-9275.jpg',
            'ethiopian dance/karo-people-traditional-dance-ceremony-omo-valley-southern-ethiopia-karo-2R6KDFG.jpg',
            'ethiopian dance/maxresdefault.jpg',
            'ethiopian dance/wolayta-dance-at-araba-minch-visit-network-ethiopia-travel-and-tour.jpg',
            'ethiopian dance/z2-maruko-ethiopia-a-20131129.jpg'
        ],
        'ancient architecture': [
            'ancient architecture/250px-ET_Tigray_asv2018-01_img32_Yeha.jpg',
            'ancient architecture/a3b777_a69fb051d43d452785a1691702fbe84f~mv2.jpg',
            'ancient architecture/Axum-Ethiopia-scaled.jpg',
            'ancient architecture/c251cbbd72825e4c1e35a453db1a31e3.jpg',
            'ancient architecture/obelisk-kingdom-Aksum-Ethiopian-name-city(0).jpg',
            'ancient architecture/Rwanda-Kings-Hut-submitted-by-Larsen-Paya1.jpeg',
            'ancient architecture/traditional-ethiopian-architecture-v0-ia60uyifrrfc1.jpg'
        ]
    };

    let currentCategory = 'all';
    let loadedImagesCount = 9; // Initial images shown
    
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Gallery category filtering
    const categoryBtns = document.querySelectorAll('.gallery-category-btn');
    const galleryGrid = document.getElementById('galleryGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            currentCategory = this.dataset.category;
            loadedImagesCount = 9;
            
            if (currentCategory === 'all') {
                showAllImages();
            } else {
                showCategoryImages(currentCategory);
            }
        });
    });

    function showAllImages() {
        // Clear current gallery
        galleryGrid.innerHTML = '';
        
        // Add all images from all categories
        Object.keys(galleryImages).forEach(category => {
            const images = galleryImages[category];
            images.forEach(imagePath => {
                const fileName = imagePath.split('/').pop();
                const alt = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, ' ');
                const galleryItem = createGalleryItem(imagePath, alt, category);
                galleryGrid.appendChild(galleryItem);
            });
        });
        
        // Hide load more button when showing all
        if (loadMoreBtn) {
            loadMoreBtn.style.display = 'none';
        }
    }

    function showCategoryImages(category) {
        // Clear current gallery
        galleryGrid.innerHTML = '';
        
        const images = galleryImages[category] || [];
        
        // Show ALL images in the category, not just a limited number
        images.forEach(imagePath => {
            const fileName = imagePath.split('/').pop();
            const alt = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, ' ');
            const galleryItem = createGalleryItem(imagePath, alt, category);
            galleryGrid.appendChild(galleryItem);
        });

        // Hide load more button since we're showing all images
        if (loadMoreBtn) {
            loadMoreBtn.style.display = 'none';
        }
    }

    function createGalleryItem(src, alt, category) {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.dataset.category = category;
        
        galleryItem.innerHTML = `
            <img src="${src}" alt="${alt}" loading="lazy">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
                <span class="gallery-category-label">${category.charAt(0).toUpperCase() + category.slice(1)}</span>
            </div>
        `;
        
        // Add click event for lightbox
        galleryItem.addEventListener('click', function() {
            openLightbox(src, alt);
        });
        
        return galleryItem;
    }

    // Initialize gallery with all images
    showAllImages();

    // Lightbox functionality
    function openLightbox(src, alt) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${src}" alt="${alt}">
                <div class="lightbox-caption">${alt}</div>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Close lightbox events
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        function closeLightbox() {
            document.body.removeChild(lightbox);
            document.body.style.overflow = 'auto';
        }
        
        // ESC key to close
        const escHandler = function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Image lazy loading and fade-in effect
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Animate elements on scroll
    const animateElements = document.querySelectorAll('.destination-card, .package-card, .feature-card, .testimonial-card');
    
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        elementObserver.observe(element);
    });

    // Contact form handling
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const country = formData.get('country');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you for your message! We will contact you soon.', 'success');
            this.reset();
        });
    }

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Notification system
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            ${type === 'success' ? 'background: #28a745;' : 'background: #dc3545;'}
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // Scroll to top functionality
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border: none;
        border-radius: 50%;
        background: var(--primary-color);
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // Add loading class to body when page loads
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    console.log('AWRA Ethiopian Tours website loaded successfully!');
});

// Add enhanced lightbox styles dynamically
const lightboxStyles = `
    .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        animation: fadeIn 0.3s ease forwards;
    }
    
    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
        text-align: center;
    }
    
    .lightbox-content img {
        width: 100%;
        height: auto;
        max-height: 80vh;
        object-fit: contain;
        border-radius: 10px;
    }
    
    .lightbox-close {
        position: absolute;
        top: -40px;
        right: 0;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        background: none;
        border: none;
        padding: 0;
        line-height: 1;
        transition: opacity 0.3s ease;
    }
    
    .lightbox-close:hover {
        opacity: 0.7;
    }

    .lightbox-caption {
        color: white;
        margin-top: 1rem;
        font-size: 1.1rem;
        text-transform: capitalize;
    }
    
    @keyframes fadeIn {
        to {
            opacity: 1;
        }
    }

    @media (max-width: 768px) {
        .lightbox-content {
            max-width: 95%;
            max-height: 95%;
        }
        
        .lightbox-close {
            top: -30px;
            font-size: 1.5rem;
        }
    }
`;

// Inject lightbox styles
const styleSheet = document.createElement('style');
styleSheet.textContent = lightboxStyles;
document.head.appendChild(styleSheet);