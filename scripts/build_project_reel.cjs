// Run with Node and sharp installed when the project or carousel images change.
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const tileWidth = 384;
const tileHeight = 256;
const columns = 8;

async function imagesIn(directory) {
    const files = await fs.readdir(path.join(root, directory), { recursive: true });
    return files.filter(file => /\.(png|jpe?g|webp)$/i.test(file))
        .sort()
        .map(file => path.join(root, directory, file));
}

async function build() {
    const square = await imagesIn('assets/carousel/square');
    const wide = await imagesIn('assets/carousel/wide');
    const projects = await imagesIn('_projects');
    const sources = [...square, ...wide, ...projects];
    const rows = Math.ceil(sources.length / columns);
    const tiles = [];

    for (const [index, source] of sources.entries()) {
        // Square tiles return to their original proportions when displayed.
        const input = await sharp(source)
            .rotate()
            .resize(tileWidth, tileHeight, { fit: index < square.length ? 'fill' : 'cover' })
            .png()
            .toBuffer();
        tiles.push({
            input,
            left: (index % columns) * tileWidth,
            top: Math.floor(index / columns) * tileHeight,
        });
    }

    const sheet = await sharp({
        create: {
            width: columns * tileWidth,
            height: rows * tileHeight,
            channels: 3,
            background: '#10141b',
        },
    }).composite(tiles).webp({ quality: 76, effort: 5 }).toBuffer();

    const data = {
        columns, rows, count: sources.length,
        squareCount: square.length,
        researchCount: square.length + wide.length,
    };
    await fs.mkdir(path.join(root, '_data'), { recursive: true });
    await fs.writeFile(path.join(root, 'assets/images/project-reel.webp'), sheet);
    await fs.writeFile(path.join(root, '_data/project_reel.json'), JSON.stringify(data, null, 2) + '\n');
}

build().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
