(() => {
    const sheet = document.querySelector('.reel-sheet');
    const track = document.querySelector('.reel-track');
    const { columns, rows, count, squareCount, researchCount } = JSON.parse(sheet.dataset.grid);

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

    // Decode one shared texture before any tiles enter the viewport.
    sheet.decode().then(() => {
        const strip = document.createElement('div');
        strip.className = 'reel-strip';
        for (const index of order) {
            const tile = document.createElement('span');
            tile.className = index < squareCount ? 'square' : 'wide';
            const x = (index % columns) / (columns - 1);
            const y = Math.floor(index / columns) / (rows - 1);
            tile.style.backgroundPosition = `${x * 100}% ${y * 100}%`;
            strip.append(tile);
        }
        track.style.setProperty('--sheet', `url("${sheet.src}")`);
        track.style.setProperty('--sheet-size', `${columns * 100}% ${rows * 100}%`);
        track.append(strip, strip.cloneNode(true));
    });
})();
