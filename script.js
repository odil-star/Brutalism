const about = document.querySelector('.about');
const counters = about.querySelector('.about__counters').querySelectorAll('h3');

counters.forEach(counter => {
    const attr = +counter.getAttribute('data-count');
    let count = 0;
    const speed = 200;
    const updateCount = () => {
        const inc = attr / speed;
        if (count < attr) {
            count += inc;
            counter.textContent = Math.ceil(count) + '+';
        } else {
            counter.textContent = attr + '+';
            clearInterval(interval);
        }
    }
    const interval = setInterval(updateCount, 10);
});