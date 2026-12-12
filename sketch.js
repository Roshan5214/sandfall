const r = require("raylib");
const { createSand, updateSand, drawSand } = require("./sand");

const running = () => !r.WindowShouldClose();

const createGrid = (screenWidth, screenHeight, pixelSize) =>
    Array.from({ length: screenHeight / pixelSize }, () =>
        new Array(screenWidth / pixelSize).fill(0),
    );

const setup = () => {
    const screen = {
        width: 800,
        height: 800,
        title: "SANDFALL",
        fps: 60,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.fps);

    const sandParticleSize = 4;

    const grid = createGrid(screen.width, screen.height, sandParticleSize);

    return {
        screen,
        cells: grid,
        sandParticleSize,
        sandColor: { r: 232, g: 193, b: 112, a: 255 },
        bgColor: { r: 27, g: 27, b: 47, a: 255 },
    };
};

const toScreenCoord = (point, pixelSize) => ({
    x: Math.ceil(point.x / pixelSize),
    y: Math.ceil(point.y / pixelSize),
});

const update = (world) => {
    const { cells, sandParticleSize } = world;

    if (r.IsMouseButtonDown(r.MOUSE_BUTTON_LEFT)) {
        world.mousePoint = toScreenCoord(
            r.GetMousePosition(),
            sandParticleSize,
        );

        if (world.mousePoint.y in cells) createSand(world);
    }
    updateSand(cells);
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(world.bgColor);

    drawSand(world);

    r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
