const player1Name = document.getElementById('name-player1')
console.log('name1', player1Name.textContent)
const player2Name = document.getElementById('name-player2')
console.log('name1', player2Name)
const player1Current = document.getElementById('counter-turn-player1')
const player2Current = document.getElementById('counter-turn-player2')
const player1Total = document.getElementById('counter-score-player1')
const player2Total = document.getElementById('counter-score-player2')
const cube1 = document.getElementById('cube1')
const cube2 = document.getElementById('cube2')


let isTurn;


function isPlayer1Turn(){
    return isTurn === player1Name.textContent
}

function randomStart(){
    const players = ['Danny', 'Ron']
    const start = (Math.floor(Math.random() * 2))
    return players[start]
}

function rollRandom(){
    return Math.floor(Math.random() * 6) + 1
}

function roll(){
    const rollBtn = document.querySelector('.roll')
    rollBtn.addEventListener('click', checkCubesValues())
}

function isEven(){
    if (isPlayer1Turn()){
        player1Current.textContent = 0
    } else {
        player2Current.textContent = 0
    }
}

function addSumDice(sum){
    let newVal;
    if (isPlayer1Turn()){
        console.log("va" , Number(player1Current.textContent))
        newVal = Number(player1Current.textContent) += sum
        player1Current.textContent = newVal
    } else {
        newVal = Number(player2Current.textContent) += sum
        player2Current.textContent = newVal
    }
}

function checkCubesValues(){
    cube1.textContent = rollRandom()
    cube2.textContent = rollRandom()
    if (cube1.textContent === cube2.textContent) {
        isEven()
        alert('This no longer your turn ')
        isTurn = player2Name.textContent
    } else {
        addSumDice(Number(cube1.textContent) + Number(cube2.textContent))
        alert('Do you want to Roll or Pass')
    }
}

function pass(){
    const passBtn = document.querySelector('.pass')
    passBtn.addEventListener('click', () => {
        if (isPlayer1Turn()){
            Number(player1Total.textContent = player1Current.textContent)
            player1Current.textContent = 0
        } else {
            Number(player2Total.textContent = player2Current.textContent)
            player2Current.textContent = 0
        }
    })
}

function resetValues(){
    player1Current.textContent = 0
    player2Current.textContent = 0
    player1Total.textContent = 0
    player2Total.textContent = 0

}

function startGame(){
    const start = document.querySelector('.start')
    isTurn = randomStart()
    start.addEventListener('click', () => {
        resetValues()
        if (isPlayer1Turn()){
            alert(`${player1Name.textContent} starts`)
            alert(`${player1Name.textContent} Plaeas press the Roll Buttons`)
        } else {
            alert(`${player2Name} starts`)
            alert(`${player2Name.textContent} Plaeas press the Roll Buttons`)
        }
    })
}
    



function main(){
    startGame()
    roll()
    pass()
}


main()
