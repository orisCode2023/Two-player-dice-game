// Game state
let gameState = {
    players: [
        { total: 0, current: 0, name: 'Danny' },
        { total: 0, current: 0, name: 'Ron' }
    ],
    currentPlayer: 0,
    gameActive: true,
    rolling: false
};

function randomStart(){
    const states = ['player1', 'player2',]
    const start = (Math.floor(Math.random() * 2))
    return states[start]
}

function updateDisplay() {
    document.getElementById('player1Total').textContent = gameState.players[0].total;
    document.getElementById('player1Current').textContent = gameState.players[0].current;
    document.getElementById('player2Total').textContent = gameState.players[1].total;
    document.getElementById('player2Current').textContent = gameState.players[1].current;

    const player1Card = document.getElementById('player1Card');
    const player2Card = document.getElementById('player2Card');

    if (randomStart() === 'player1') {
        player1Card.classList.add('active');
        player2Card.classList.remove('active');
        player1Card.querySelector('.current-turn').textContent = 'Your turn';
        player2Card.querySelector('.current-turn').textContent = 'Hold';
    } else {
        player1Card.classList.remove('active');
        player2Card.classList.add('active');
        player1Card.querySelector('.current-turn').textContent = 'Hold';
        player2Card.querySelector('.current-turn').textContent = gameState.gameMode === 'pvc' ? '' : 'Your Turn';
    }
}


function randomRoll(){
    return Math.floor(Math.random() * 7) +1
}

function turn(){
    const dice1 = randomRoll()
    const dice2 = randomRoll()

    
    if (dice1 === dice2){
        gameState.players.total = 0
    } else {
        gameState.players.total += (dice1 + dice2)        
    }

    const dice1Element = document.getElementById('dice1')
    dice1Element.textContent = dice1
    const dice2Element = document.getElementById('dice2')
    dice2Element.textContent = dice2
}


updateDisplay()
turn()
