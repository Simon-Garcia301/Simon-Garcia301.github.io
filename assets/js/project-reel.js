(() => {
    const reel = document.querySelector('.project-reel');
    const track = reel.querySelector('.reel-track');
    const toggle = reel.querySelector('.reel-toggle');
    const images = [...reel.querySelector('template').content.querySelectorAll('img')];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function shuffle(items) {
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }
        return items;
    }

    // Spread project figures through the larger research collection.
    const projects = shuffle(images.filter(image => image.src.includes('/projects/')));
    const order = shuffle(images.filter(image => !image.src.includes('/projects/')));
    projects.forEach((project, index) => {
        const position = Math.floor((index + Math.random()) * images.length / projects.length);
        order.splice(index === 0 ? 0 : position, 0, project);
    });
    track.append(...order);

    if (track.scrollWidth <= reel.clientWidth) return;

    let paused = motion.matches;
    let animation;

    // Decode the visible strip and three more tiles beyond the right edge.
    function prepareTiles() {
        const tiles = [...track.children];
        const next = tiles.findIndex(tile => tile.offsetLeft >= reel.clientWidth);
        const end = next < 0 ? tiles.length : next + 3;
        const upcoming = tiles.slice(0, end);
        for (const tile of upcoming) tile.loading = 'eager';
        return Promise.allSettled(upcoming.map(tile => tile.decode()));
    }

    function slide() {
        const first = track.firstElementChild;
        const distance = first.nextElementSibling.offsetLeft - first.offsetLeft;
        const ready = prepareTiles();
        animation = track.animate(
            [{ transform: 'translateX(0)' }, { transform: `translateX(-${distance}px)` }],
            { duration: distance * 35, easing: 'linear', fill: 'forwards' }
        );
        animation.onfinish = async () => {
            await ready;
            animation.cancel();
            track.append(first);
            slide();
        };
        if (paused || document.hidden) animation.pause();
    }

    function updatePlayback() {
        toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
        toggle.firstElementChild.className = paused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
        if (!animation) return;
        if (paused || document.hidden) animation.pause();
        else animation.play();
    }

    async function start() {
        await prepareTiles();
        toggle.hidden = false;
        slide();
        updatePlayback();
    }

    start();
    toggle.addEventListener('click', () => {
        paused = !paused;
        updatePlayback();
    });
    document.addEventListener('visibilitychange', updatePlayback);
    motion.addEventListener('change', () => {
        paused = motion.matches;
        updatePlayback();
    });
    const observer = new ResizeObserver(prepareTiles);
    observer.observe(reel);
})();
