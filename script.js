// Enhanced subjects data for all 8 semesters
const subjectsData = {
    '1-1': [
        {name: 'Engineering Mathematics-I', code: 'MA101'},
        {name: 'Engineering Physics', code: 'PH101'},
        {name: 'Engineering Chemistry', code: 'CH101'},
        {name: 'Programming for Problem Solving', code: 'CS101'},
        {name: 'Engineering Graphics', code: 'ME101'},
        {name: 'English Communication', code: 'EN101'}
    ],
    '1-2': [
        {name: 'Engineering Mathematics-II', code: 'MA102'},
        {name: 'Basic Electrical Engineering', code: 'EE101'},
        {name: 'Environmental Science', code: 'ES101'},
        {name: 'Workshop Technology', code: 'ME102'},
        {name: 'Engineering Mechanics', code: 'CE101'},
        {name: 'Basic Electronics Engineering', code: 'EC101'}
    ],
    '2-3': [
        {name: 'Engineering Mathematics-III', code: 'MA201'},
        {name: 'Data Structures', code: 'CS201'},
        {name: 'Digital Logic Design', code: 'CS202'},
        {name: 'Computer Organization', code: 'CS203'},
        {name: 'Discrete Mathematics', code: 'CS204'},
        {name: 'Technical Communication', code: 'EN201'}
    ],
    '2-4': [
        {name: 'Engineering Mathematics-IV', code: 'MA202'},
        {name: 'Design & Analysis of Algorithms', code: 'CS205'},
        {name: 'Database Management Systems', code: 'CS206'},
        {name: 'Operating Systems', code: 'CS207'},
        {name: 'Computer Networks', code: 'CS208'},
        {name: 'Object Oriented Programming', code: 'CS209'}
    ],
    '3-5': [
        {name: 'Theory of Computation', code: 'CS301'},
        {name: 'Compiler Design', code: 'CS302'},
        {name: 'Software Engineering', code: 'CS303'},
        {name: 'Web Technologies', code: 'CS304'},
        {name: 'Machine Learning', code: 'CS305'},
        {name: 'Artificial Intelligence', code: 'CS306'}
    ],
    '3-6': [
        {name: 'Data Mining', code: 'CS307'},
        {name: 'Information Security', code: 'CS308'},
        {name: 'Mobile App Development', code: 'CS309'},
        {name: 'Cloud Computing', code: 'CS310'},
        {name: 'Big Data Analytics', code: 'CS311'},
        {name: 'Blockchain Technology', code: 'CS312'}
    ],
    '4-7': [
        {name: 'Project Management', code: 'CS401'},
        {name: 'Advanced Database Systems', code: 'CS402'},
        {name: 'Internet of Things', code: 'CS403'},
        {name: 'Cyber Security', code: 'CS404'},
        {name: 'DevOps & Deployment', code: 'CS405'},
        {name: 'Major Project-I', code: 'CS406'}
    ],
    '4-8': [
        {name: 'Industry Training', code: 'CS407'},
        {name: 'Major Project-II', code: 'CS408'},
        {name: 'Seminar & Presentation', code: 'CS409'},
        {name: 'Professional Ethics', code: 'CS410'},
        {name: 'Entrepreneurship', code: 'CS411'},
        {name: 'Comprehensive Viva', code: 'CS412'}
    ]
};

// Main function to show semester subjects
function showSemester(year, semester) {
    const modal = document.getElementById('subjectsModal');
    const title = document.getElementById('modalTitle');
    const grid = document.getElementById('subjectsGrid');
    
    const yearNames = {'1st': '1st', '2nd': '2nd', '3rd': '3rd', '4th': '4th'};
    title.textContent = `${yearNames[year]} Year - Semester ${semester} Subjects`;
    
    const subjects = subjectsData[`${year.charAt(0)}-${semester}`] || [];
    
    grid.innerHTML = subjects.map(subject => 
        `<div class="subject-card" onclick="openNotes('${subject.code}', '${subject.name}')">
            <div class="subject-name">${subject.name}</div>
            <div class="subject-code">${subject.code}</div>
        </div>`
    ).join('');
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal function
function closeModal() {
    const modal = document.getElementById('subjectsModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Function to handle notes opening (placeholder for now)
function openNotes(code, name) {
    // This is where you would implement the actual notes viewing functionality
    // For now, we'll show an alert with enhanced message
    alert(`📚 Opening notes for ${name} (${code})\n\n🚀 Coming Soon Features:\n• 📖 Interactive PDF Viewer\n• 📝 Topic-wise Notes\n• 🧪 Practice Questions\n• 💾 Download Options\n• 🔖 Bookmarking\n• 📊 Progress Tracking\n\n💡 Stay tuned for updates!`);
}

// Function to show year overview (optional feature)
function showYear(year) {
    // Optional: You could implement year overview functionality here
    console.log(`Showing overview for ${year} year`);
    
    // Add a subtle animation to the clicked card
    const clickedCard = document.querySelector(`[data-year="${year}"]`);
    if (clickedCard) {
        clickedCard.style.transform = 'scale(1.02)';
        setTimeout(() => {
            clickedCard.style.transform = '';
        }, 200);
    }
}

// Enhanced search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const yearCards = document.querySelectorAll('.year-card');
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        yearCards.forEach(card => {
            const cardText = card.textContent.toLowerCase();
            const isVisible = cardText.includes(searchTerm) || searchTerm === '';
            
            card.style.display = isVisible ? 'block' : 'none';
            
            // Add search highlighting effect
            if (searchTerm && isVisible) {
                card.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.3)';
            } else {
                card.style.boxShadow = '';
            }
        });
        
        // Show "no results" message if no cards are visible
        const visibleCards = Array.from(yearCards).filter(card => 
            card.style.display !== 'none'
        );
        
        if (visibleCards.length === 0 && searchTerm) {
            showNoResultsMessage();
        } else {
            hideNoResultsMessage();
        }
    });
}

// Show no results message
function showNoResultsMessage() {
    let noResultsMsg = document.getElementById('noResultsMessage');
    if (!noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.id = 'noResultsMessage';
        noResultsMsg.style.cssText = `
            text-align: center;
            color: var(--text-secondary);
            font-size: 1.2rem;
            padding: 3rem;
            grid-column: 1 / -1;
        `;
        noResultsMsg.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
            <h3>No results found</h3>
            <p>Try searching with different keywords</p>
        `;
        document.querySelector('.year-grid').appendChild(noResultsMsg);
    }
    noResultsMsg.style.display = 'block';
}

// Hide no results message
function hideNoResultsMessage() {
    const noResultsMsg = document.getElementById('noResultsMessage');
    if (noResultsMsg) {
        noResultsMsg.style.display = 'none';
    }
}

// Create floating particles animation
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 4 + 2;
        const left = Math.random() * 100;
        const animationDelay = Math.random() * 12;
        const animationDuration = Math.random() * 8 + 8;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-delay: ${animationDelay}s;
            animation-duration: ${animationDuration}s;
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// Animate statistics numbers
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                
                // Extract number from text (handle cases like "4.9★")
                const numMatch = finalValue.match(/[\d.]+/);
                if (numMatch) {
                    const finalNumber = parseFloat(numMatch[0]);
                    const suffix = finalValue.replace(numMatch[0], '');
                    animateNumber(target, 0, finalNumber, suffix, 2000);
                }
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Number animation function
function animateNumber(element, start, end, suffix = '', duration = 2000) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = start + (end - start) * easeOut;
        
        // Format number based on type
        if (end >= 1000) {
            element.textContent = Math.floor(current / 1000) + 'K' + suffix;
        } else if (end % 1 !== 0) {
            element.textContent = current.toFixed(1) + suffix;
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// Add smooth scrolling to semester buttons
function addSmoothScrolling() {
    const semesterBtns = document.querySelectorAll('.semester-btn');
    
    semesterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            
            ripple.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${event.clientX - rect.left - size/2}px;
                top: ${event.clientY - rect.top - size/2}px;
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Handle modal click outside to close
function handleModalEvents() {
    const modal = document.getElementById('subjectsModal');
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Handle escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

// Add loading screen functionality
function handleLoadingScreen() {
    const loadingOverlay = document.querySelector('.loading-overlay');
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            loadingOverlay.style.visibility = 'hidden';
        }, 2000);
    });
}

// Add CSS for ripple effect
function addRippleCSS() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initializeSearch();
    createParticles();
    animateStats();
    addSmoothScrolling();
    handleModalEvents();
    handleLoadingScreen();
    addRippleCSS();
    
    // Add stagger animation to year cards
    const yearCards = document.querySelectorAll('.year-card');
    yearCards.forEach((card, index) => {
        card.style.animationDelay = (index * 0.1) + 's';
        card.style.opacity = '0';
        card.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s forwards`;
    });
    
    // Add CSS for fade in animation
    const fadeStyle = document.createElement('style');
    fadeStyle.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(fadeStyle);
    
    console.log('🚀 ZeroBuGNotes initialized successfully!');
});