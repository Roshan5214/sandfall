const r = require("raylib");

const createSand = (world) =>
    (world.cells[world.mousePoint.y][world.mousePoint.x] = 1);

const fillCell = (x, y, cells) => (cells[y][x] = 1);

const emptyCell = (x, y, cells) => (cells[y][x] = 0);

const moveSandDownwards = (cells, x, y) => {
    fillCell(x, y + 1, cells);
    emptyCell(x, y, cells);
};

const moveSandRight = (cells, x, y) => {
    fillCell(x + 1, y + 1, cells);
    emptyCell(x, y, cells);
};

const moveSandLeft = (cells, x, y) => {
    fillCell(x - 1, y + 1, cells);
    emptyCell(x, y, cells);
};

const doesCellExist = (index, cells) => index in cells;

const isCellEmpty = (x, y, cells) => cells[y][x] === 0;

const updateSand = (cells) => {
    const gridHeight = cells.length;
    const gridWidth = cells[0].length;

    for (let y = gridHeight - 1; y >= 0; y--) {
        for (let x = 0; x < gridWidth; x++) {
            if (!isCellEmpty(x, y, cells)) {
                if (
                    doesCellExist(y + 1, cells) &&
                    isCellEmpty(x, y + 1, cells)
                ) {
                    moveSandDownwards(cells, x, y);
                } else {
                    if (
                        doesCellExist(y + 1, cells) &&
                        isCellEmpty(x + 1, y + 1, cells)
                    ) {
                        moveSandRight(cells, x, y);
                    }
                    if (
                        doesCellExist(y + 1, cells) &&
                        isCellEmpty(x - 1, y + 1, cells)
                    ) {
                        moveSandLeft(cells, x, y);
                    }
                }
            }
        }
    }
};

const drawSandParticle = (x, y, sandParticleSize, sandColor) =>
    r.DrawRectangle(
        x * sandParticleSize,
        y * sandParticleSize,
        sandParticleSize,
        sandParticleSize,
        sandColor,
    );

const drawSand = (world) => {
    const { cells, sandParticleSize, sandColor } = world;
    const gridHeight = cells.length;
    const gridWidth = cells[0].length;

    for (let y = 0; y < gridHeight; y++) {
        for (let x = 0; x < gridWidth; x++) {
            if (!isCellEmpty(x, y, cells))
                drawSandParticle(x, y, sandParticleSize, sandColor);
        }
    }
};

module.exports = {
    createSand,
    updateSand,
    drawSand,
};
