const r = require("raylib");

const createSand = (world) =>
    (world.cells[world.mousePoint.y][world.mousePoint.x] = 1);

const moveSandDownwards = (cells, x, y) => {
    cells[y + 1][x] = 1;
    cells[y][x] = 0;
};

const moveSandRight = (cells, x, y) => {
    cells[y + 1][x + 1] = 1;
    cells[y][x] = 0;
};

const moveSandLeft = (cells, x, y) => {
    cells[y + 1][x - 1] = 1;
    cells[y][x] = 0;
};

const updateSand = (cells) => {
    for (let y = cells.length - 1; y >= 0; y--) {
        for (let x = 0; x < cells[0].length; x++) {
            if (cells[y][x] === 1) {
                if (y + 1 in cells && cells[y + 1][x] === 0) {
                    moveSandDownwards(cells, x, y);
                } else {
                    if (y + 1 in cells && cells[y + 1][x + 1] === 0) {
                        moveSandRight(cells, x, y);
                    }
                    if (y + 1 in cells && cells[y + 1][x - 1] === 0) {
                        moveSandLeft(cells, x, y);
                    }
                }
            }
        }
    }
};

const drawSand = (world) => {
    const { cells, sandParticleSize } = world;
    for (let y = 0; y < cells.length; y++) {
        for (let x = 0; x < cells[0].length; x++) {
            if (cells[y][x] === 1)
                r.DrawRectangle(
                    x * sandParticleSize,
                    y * sandParticleSize,
                    sandParticleSize,
                    sandParticleSize,
                    world.sandColor,
                );
        }
    }
};

module.exports = {
    createSand,
    updateSand,
    drawSand,
};
