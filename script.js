document.addEventListener('DOMContentLoaded', () => {
    // Hero text animation
    const h1 = document.querySelector('.hero h1');
    const highlight = h1.querySelector('.highlight');
    highlight.style.width = '0'; // Initial state for animation

    // Carousel functionality
    const carouselContainer = document.querySelector('.carousel-container');
    const carouselTrack = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const dots = Array.from(document.querySelectorAll('.dot'));

    let currentIndex = 0;
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;

    // Function to set the position of the carousel
    function setPositionByIndex() {
        const slideWidth = slides[0].offsetWidth + 40; // 40px is the gap
        currentTranslate = -currentIndex * slideWidth;
        carouselTrack.style.transform = `translateX(${currentTranslate}px)`;
        updateDots();
    }

    // Function to update the active dot
    function updateDots() {
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    }

    // Touch and mouse events for swipe
    carouselTrack.addEventListener('mousedown', startDrag);
    carouselTrack.addEventListener('mouseup', endDrag);
    carouselTrack.addEventListener('mouseleave', endDrag);
    carouselTrack.addEventListener('mousemove', drag);

    carouselTrack.addEventListener('touchstart', startDrag);
    carouselTrack.addEventListener('touchend', endDrag);
    carouselTrack.addEventListener('touchmove', drag);

    function getPositionX(event) {
        return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
    }

    function startDrag(event) {
        isDragging = true;
        startPos = getPositionX(event);
        carouselTrack.style.transition = 'none'; // Disable transition for drag
    }

    function drag(event) {
        if (!isDragging) return;
        const currentPosition = getPositionX(event);
        const diff = currentPosition - startPos;
        currentTranslate = prevTranslate + diff;
        carouselTrack.style.transform = `translateX(${currentTranslate}px)`;
    }

    function endDrag() {
        if (!isDragging) return;
        isDragging = false;
        
        const movedBy = currentTranslate - prevTranslate;
        const swipeThreshold = 50; // Threshold in pixels
        const slideWidth = slides[0].offsetWidth + 40;

        // Determine if it was a swipe
        if (movedBy < -swipeThreshold && currentIndex < slides.length - 1) {
            currentIndex++;
        } else if (movedBy > swipeThreshold && currentIndex > 0) {
            currentIndex--;
        }
        
        // Reset the position to the current slide
        setPositionByIndex();
        prevTranslate = currentTranslate;
        carouselTrack.style.transition = 'transform 0.5s ease-in-out'; // Re-enable transition
    }

    // Dot click functionality
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            currentIndex = parseInt(dot.dataset.slide);
            setPositionByIndex();
            prevTranslate = currentTranslate;
        });
    });

    // Handle window resize to re-calculate carousel position
    window.addEventListener('resize', () => {
        setPositionByIndex();
        prevTranslate = currentTranslate;
    });

    // Initial position on load
    setPositionByIndex();
    
});