const board = document.querySelector('.board');
const blockWidth = 50;
const blockHeight = 50;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let startbtn = document.querySelector('.startbtn');
let startGame = document.querySelector('.start');
let restartbtn = document.querySelector('.restartbtn');
let restartGame = document.querySelector('.restart');
let model = document.querySelector('.model');
const scoreElement = document.querySelector('#score');
const highscoreElement = document.querySelector('#high-score');
const timeElement = document.querySelector('#time');
let score = 0;
let highScore = localStorage.getItem('highScore') || 0;
let time = `00-00`;
highscoreElement.innerText = highScore;
const blocks = [];
let snake = [{ x: 1, y: 3 }];

let direction = "RIGHT";
let intervalId = null;
let timerId = null;

// ✅ FIX 1: Math.random() correct
let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};

// board create
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render() {

    // draw food
    blocks[`${food.x}-${food.y}`].classList.add("food");

    // calculate next head
    let head = null;

    if (direction === "RIGHT") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === "LEFT") {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === "UP") {
        head = { x: snake[0].x - 1, y: snake[0].y };
    } else if (direction === "DOWN") {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }

    // ✅ FIX 2: stop after game over
    if (
        head.x < 0 || head.x >= rows ||
        head.y < 0 || head.y >= cols
    ) {
        // alert("Game Over");
        restartGame.style.display = "flex";
        model.style.display = "flex";
        startGame.style.display = "none";
        clearInterval(intervalId);
        return;
    }

    // remove old snake
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    // food eaten
    if (head.x === food.x && head.y === food.y) {

        blocks[`${food.x}-${food.y}`].classList.remove("food");

        // ✅ FIX 3: new food generate correctly
        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };

        snake.unshift(head); // grow

        score +=10;
        scoreElement.innerText = score;

        if(score>highScore){
            highScore = score;
            localStorage.setItem("highScore",highScore.toString());
        }

    } else {
        snake.unshift(head);
        snake.pop();
    }

    // draw snake
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}



// controls
document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    } else if (e.key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
    } else if (e.key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
    } else if (e.key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
    }
});

//start game
startbtn.addEventListener("click",()=>{
  model.style.display = "none";
  intervalId = setInterval(() => {
    render();
}, 400);

timerId = setInterval(()=>{
    let[min,sec] = time.split("-").map(Number);
    if(sec == 59){
        min++;
        sec = 0;
    }else{
        sec++;
    }

    time = `${min}-${sec}`;
    timeElement.innerText = time;
},1000)

})


//restart game

restartbtn.addEventListener("click",restart);

function restart(){

     blocks[`${food.x}-${food.y}`].classList.remove("food");

     snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });


     model.style.display = "none";
     snake = [{ x: 2, y: 3 }];
      food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};

     direction = "DOWN";

     score = 0;
     time = `00-00`;

     scoreElement.innerText = score;
     timeElement.innerText = time;
     highscoreElement.innerText = highScore;




      intervalId = setInterval(() => {
    render();
}, 400);
     
}
