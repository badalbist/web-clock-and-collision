let canvas = document.getElementById("myCanvas");
let ctx = canvas.getContext("2d");

// First ball
let ball1 = {
    x: 100,
    y: 150,
    radius: 20,
    dx: 3,
    dy: 2,
    color: "red"
};

// Second ball
let ball2 = {
    x: 400,
    y: 200,
    radius: 25,
    dx: -3,
    dy: -2,
    color: "blue"
};

function drawBall(ball) {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = ball.color;
    ctx.fill();
    ctx.closePath();
}

function moveBall(ball) {
    ball.x = ball.x + ball.dx;
    ball.y = ball.y + ball.dy;

    // Bounce from left and right walls
    if (ball.x + ball.radius > canvas.width ||
        ball.x - ball.radius < 0) {
        ball.dx = -ball.dx;
    }

    // Bounce from top and bottom walls
    if (ball.y + ball.radius > canvas.height ||
        ball.y - ball.radius < 0) {
        ball.dy = -ball.dy;
    }
}

function collision() {
    let dx = ball2.x - ball1.x;
    let dy = ball2.y - ball1.y;

    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < ball1.radius + ball2.radius) {
        // Swap the directions of the two balls
        let tempX = ball1.dx;
        let tempY = ball1.dy;

        ball1.dx = ball2.dx;
        ball1.dy = ball2.dy;

        ball2.dx = tempX;
        ball2.dy = tempY;
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBall(ball1);
    drawBall(ball2);

    moveBall(ball1);
    moveBall(ball2);

    collision();

    requestAnimationFrame(animate);
}

animate();
