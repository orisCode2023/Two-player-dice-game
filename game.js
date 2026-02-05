let gameState = {
    players: [
        { total: 0, current: 0, name: 'Danny' },
        { total: 0, current: 0, name: 'Ron' }
    ],
    currentPlayer: 0,
    gameActive: true,
    rolling: false
};


// const diceFaces = {
//     1: [{ x: 50, y: 50 }],
//     2: [{ x: 25, y: 25 }, { x: 75, y: 75 }],
//     3: [{ x: 25, y: 25 }, { x: 50, y: 50 }, { x: 75, y: 75 }],
//     4: [{ x: 25, y: 25 }, { x: 75, y: 25 }, { x: 25, y: 75 }, { x: 75, y: 75 }],
//     5: [{ x: 25, y: 25 }, { x: 75, y: 25 }, { x: 50, y: 50 }, { x: 25, y: 75 }, { x: 75, y: 75 }],
//     6: [{ x: 25, y: 25 }, { x: 75, y: 25 }, { x: 25, y: 50 }, { x: 75, y: 50 }, { x: 25, y: 75 }, { x: 75, y: 75 }]
// };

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

function drawDice(number) {
    const dice1 = document.getElementById('dice1');
    const dice2 = document.getElementById('dice2');
    // const face1 = dice1.querySelector('.dice-face');
    // const face2 = dice2.querySelector('.dice-face');
    
    face1.innerHTML = '';
    face2.innerHTML = '';
    
    const dots = diceFaces[number];
    dots.forEach(dot => {
        const dotEl = document.createElement('span');
        dotEl.className = 'dot';
        dotEl.style.left = `${dot.x}%`;
        dotEl.style.top = `${dot.y}%`;
        face1.appendChild(dotEl);
        face2.appendChild(dotEl);
    });
}

async function rollDice() {
    if (!gameState.gameActive || gameState.rolling) return;
    
    gameState.rolling = true;
    const dice = document.getElementById('dice');
    dice.classList.add('rolling');
    
    // Animate random numbers
    for (let i = 0; i < 10; i++) {
        drawDice(Math.floor(Math.random() * 6) + 1);
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Final roll
    const result = Math.floor(Math.random() * 6) + 1;
    drawDice(result);
    
    dice.classList.remove('rolling');
    gameState.rolling = false;
    
    return result;
}


document.getElementById('rollBtn').addEventListener('click', async () => {
    if (!gameState.gameActive || gameState.rolling) return;
    
    document.getElementById('resultMessage').textContent = '';
    
    const roll = await rollDice();
    
    if (roll === 1) {
        // Lost turn
        gameState.players[gameState.currentPlayer].current = 0;
        showMessage(`💥 you rolled 1! You lost the turn score`, 'error');
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        switchPlayer();
    } else {
        // Add to current
        gameState.players[gameState.currentPlayer].current += roll;
        updateDisplay();
        showMessage(`🎲 roll ${roll}!`, 'info');
    }
});



// Hold button
document.getElementById('holdBtn').addEventListener('click', () => {
    if (!gameState.gameActive || gameState.rolling) return;
    
    const player = gameState.players[gameState.currentPlayer];
    
    if (player.current === 0) {
        showMessage('Nothing to keep! Roll the dice first', 'error');
        return;
    }
    
    player.total += player.current;
    player.current = 0;
    
    updateDisplay();
    
    // Check for win
    if (player.total >= 100) {
        endGame();
    } else {
        showMessage(`✅ Saved! ${player.total} Total Points`, 'success');
        setTimeout(() => {
            switchPlayer();
        }, 1000);
    }
});

// Switch player
async function switchPlayer() {
    gameState.currentPlayer = gameState.currentPlayer === 0 ? 1 : 0;
    updateDisplay();
    document.getElementById('resultMessage').textContent = '';
    
    // Computer turn
    if (gameState.gameMode === 'pvc' && gameState.currentPlayer === 1) {
        await computerTurn();
    }
}



updateDisplay();
drawDice(1);