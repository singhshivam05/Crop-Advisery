// Wait for the entire page to load before running the script
document.addEventListener('DOMContentLoaded', function() {

    // --- Sidebar Navigation ---
    const navItems = document.querySelectorAll('.sidebar-nav li');

    navItems.forEach(item => {
        item.addEventListener('click', function(event) {
            // Prevent the default link behavior
            event.preventDefault();

            // Remove 'active' class from all items
            navItems.forEach(i => i.classList.remove('active'));

            // Add 'active' class to the clicked item
            this.classList.add('active');

            // Special alert for Pest Alerts
            if (this.id === 'pest-alerts') {
                alert('Pest Alert: High risk of locusts detected in the area. Take necessary precautions.');
            }
        });
    });

    // --- Dynamic Progress Bars and Circles ---

    // 1. Soil Health Circle
    const soilHealthCircle = document.querySelector('.progress-circle');
    const soilHealthValue = document.getElementById('soil-health-value');
    const targetSoilHealth = 78; // The final percentage
    
    animateValue(soilHealthValue, 0, targetSoilHealth, 1500, '%');
    soilHealthCircle.style.background = `conic-gradient(#4CAF50 ${targetSoilHealth}%, #E0E0E0 0)`;


    // 2. Water Level Bar
    const waterLevelBar = document.getElementById('water-level-bar');
    const waterLevelValue = document.getElementById('water-level-value');
    const targetWaterLevel = 65; // The final percentage

    // This triggers the CSS transition for the bar's width
    setTimeout(() => {
        waterLevelBar.style.width = targetWaterLevel + '%';
    }, 100);

    animateValue(waterLevelValue, 0, targetWaterLevel, 1500, '%');

    
    /**
     * Helper function to animate a number counting up.
     * @param {HTMLElement} element - The HTML element to update.
     * @param {number} start - The starting number.
     * @param {number} end - The final number.
     * @param {number} duration - Animation duration in milliseconds.
     * @param {string} suffix - A string to append after the number (e.g., '%').
     */
    function animateValue(element, start, end, duration, suffix = '') {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.innerText = Math.floor(progress * (end - start) + start) + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const navItems = document.querySelectorAll(".sidebar li");

    navItems.forEach(item => {
        item.addEventListener("click", function (e) {
            e.preventDefault();

            // Remove active class from all
            navItems.forEach(i => i.classList.remove("active"));

            // Add active class to clicked
            this.classList.add("active");

            // Scroll to the corresponding section
            const sectionId = this.getAttribute("data-section");
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});
