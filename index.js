//board
const blockSize = 25;
const rows = 20;
const cols = 20;
let board;
let context;

//snake head
let snakeX = blockSize * 5;
let snakeY = blockSize * 5;

let velocityX = 0;
let velocityY = 0;

let snakeBody = [];


//food
let foodX;
let foodY;

let gameOver = false;


window.onload = function () {
    board = document.getElementById('board');
    board.height = rows * blockSize;
    board.width = cols * blockSize;
    context = board.getContext('2d'); // used for drawing on the board

    spawnFood();
    document.addEventListener('keyup', changeDirection);
    //update();
    setInterval (update, 1000/10); //100 ms
};

function update() {
    if (gameOver) {
        return;
    }

    context.fillStyle = 'black';
    context.fillRect(0, 0, board.width, board.height);
    
    context.fillStyle = 'maroon'
    context.fillRect(foodX, foodY, blockSize, blockSize);

    if (snakeX === foodX && snakeY == foodY) {
        snakeBody.push([foodX, foodY]);
        spawnFood();
    }

    for (let i=snakeBody.length-1; i>0; i--) {
        snakeBody[i] = snakeBody[i-1];
    }
    if (snakeBody.length) {
        snakeBody[0] = [snakeX, snakeY]
    }


    context.fillStyle = 'green'
    snakeX += velocityX * blockSize;
    snakeY += velocityY * blockSize;
    context.fillRect(snakeX, snakeY, blockSize, blockSize);
    for (let i=0; i< snakeBody.length; i++) {
        context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize);
    }

    //game over conditions
    if (snakeX < 0 || snakeX > cols*blockSize || snakeY < 0 || snakeY> rows*blockSize) {
        gameOver = true;
        alert('GAME OVER!');
    }

    for (let i=0; i < snakeBody.length; i++)
        if (snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1]) {
            gameOver = true;
            alert('GAME OVER!');
        }

};

function spawnFood () {
    foodX = Math.floor(Math.random()*cols) * blockSize;
    foodY = Math.floor(Math.random()*rows) * blockSize;
}

function changeDirection(event) {
    if (event.code == 'ArrowUp' && velocityY != 1) {
        velocityX = 0;
        velocityY = -1;
    } else if (event.code == 'ArrowDown' && velocityY != -1) {
        velocityX = 0;
        velocityY = 1;
    } else if (event.code == 'ArrowLeft' && velocityX != 1) {
        velocityX = -1;
        velocityY = 0;
    } else if (event.code == 'ArrowRight'&& velocityX != -1) {
        velocityX = 1;
        velocityY = 0;
    }
};
