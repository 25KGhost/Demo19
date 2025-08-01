// Slider functionality
document.addEventListener('DOMContentLoaded', function() {
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    // Change slide function
    function changeSlide(index) {
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        
        // In a real implementation, this would change the hero background
        const hero = document.querySelector('.hero');
        const backgrounds = [
            'url(../images/hero-bg.jpg)',
            'url(../images/property1.jpg)',
            'url(../images/property2.jpg)'
        ];
        
        hero.style.backgroundImage = backgrounds[index];
        currentSlide = index;
    }
    
    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            changeSlide(index);
        });
    });
    
    // Auto slide change
    setInterval(() => {
        const nextSlide = (currentSlide + 1) % dots.length;
        changeSlide(nextSlide);
    }, 5000);
});