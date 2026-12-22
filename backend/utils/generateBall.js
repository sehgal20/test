export function generateBall() {
    const options = [0, 1, 2, 3, 4, 5, 6, "W"];
    const ball = options[Math.floor(Math.random() * options.length)];
    return ball;
}