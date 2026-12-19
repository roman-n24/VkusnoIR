document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');

        if (targetId === '#') {
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (!targetElement) {
            return;
        }

        e.preventDefault();

        const headerOffset = 80;
        const startPosition = window.scrollY;
        const targetPosition = targetElement.getBoundingClientRect().top + startPosition - headerOffset;
        const distance = targetPosition - startPosition;
        const duration = 800;
        let startTime = null;

        function ease(t, b, c, d) {
            t /= d / 2;

            if (t < 1) {
                return c / 2 * t * t * t + b;
            }

            t -= 2;

            return c / 2 * (t * t * t + 2) + b;
        }

        function animation(currentTime) {
            if (startTime === null) {
                startTime = currentTime;
            }

            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);

            window.scrollTo(0, run);

            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }

        requestAnimationFrame(animation);
    });
});