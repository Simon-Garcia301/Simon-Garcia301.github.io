(() => {
    const track = document.querySelector('.reel-track');
    const researchCount = Number(track.dataset.researchCount);
    const strips = [...track.children];
    const count = strips[0].children.length;

    function shuffle(items) {
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }
        return items;
    }

    const indices = Array.from({ length: count }, (_, i) => i);
    const order = shuffle(indices.slice(0, researchCount));
    const projects = shuffle(indices.slice(researchCount));
    projects.forEach((project, index) => {
        const position = Math.floor((index + Math.random()) * count / projects.length);
        order.splice(index === 0 ? 0 : position, 0, project);
    });

    // The page already has a complete carousel. Only the order is randomized.
    for (const strip of strips) {
        order.forEach((index, position) => {
            strip.children[index].style.order = position;
        });
    }
})();
