let cells = document.querySelectorAll('.cell');
let reset = document.querySelector('.reset');
let turnContainer = document.querySelector('.turnDetails');
let winModal = document.querySelector('.modal');
let winMessageContent = document.querySelector('.winMessageContent');
let playAgain = document.querySelector('.playAgain');
const ting = new Audio('ting.mp3');
const winAudio = new Audio('gameover.mp3');
let isGameOver = false;
let turn = 'X';
const resetFunction = () => {
    for (let i = 0; i < cells.length; i++) {
        cells[i].innerHTML = '';
    }
    turn = 'X';
    isGameOver = false;
    turnContainer.innerHTML = `Turn for X`;
    winModal.style.display = 'none';
};
reset.addEventListener('click', () => {
    resetFunction();
});
const checkWin = () => {
    const win = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    for (let i = 0; i < win.length; i++) {
        let indexes = win[i];
        if (cells[indexes?.[0]].innerHTML === cells[indexes?.[1]].innerHTML &&
            cells[indexes?.[1]].innerHTML === cells[indexes?.[2]].innerHTML &&
            cells[indexes?.[0]].innerHTML !== '') {
            let winner = cells[indexes?.[0]].innerHTML;
            turnContainer.innerHTML = `Winner is ${winner}`;
            isGameOver = true;
            winAudio.play();     
            
            // Show the modal with the win message
            winMessageContent.innerHTML = `Winner is ${winner} 🎉`;
            winModal.style.display = 'flex';
            playAgain.addEventListener('click', resetFunction);
        }
    }
};
const checkForDraw = () => {
    let anyBlockEmpty = false;
    for (let i = 0; i < cells.length; i++) {
        if (cells[i].innerHTML === '') {
            anyBlockEmpty = true;
            break;
        }
    }
    if(anyBlockEmpty){
        return;
    }
    //anyBlockEmpty is false means all blocks are filled
    if (!anyBlockEmpty && !isGameOver) {
        winMessageContent.innerHTML = 'Game Draw 🤝';
        winModal.style.display = 'flex';
        playAgain.addEventListener('click', resetFunction);
        winAudio.play();
    }
}
for (let i = 0; i < cells.length; i++) {
    cells[i].addEventListener('click', (e) => {
        if (e.target.innerHTML === '' && !isGameOver) {
            e.target.innerHTML = turn;
            turn = turn === 'X' ? '0' : 'X';
            turnContainer.innerHTML = `Turn for ${turn}`;
            ting.play();
            checkWin();
            checkForDraw();
        }
    });
}
