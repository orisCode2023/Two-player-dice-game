const container = document.querySelector('.container')
const mainGame = addElementWithClass('main', 'main-game')

function createHtmlElement(tag) {
    return document.createElement(tag)
}
function addElementWithClass(tag, ...className) {
    const element = createHtmlElement(tag)
    element.classList.add(...className)
    return element
}

function addElementWithIdAndText(tag, tagId, text) {
    const element = createHtmlElement(tag)
    element.id = tagId
    element.textContent = text
    return element
}
function addElementWithTextContent(tag, text) {
    tag = createHtmlElement(tag)
    tag.textContent = text
    return tag
}

function addElementWithTextContentAndClass(tag, className, text) {
    tag = addElementWithClass(tag, className)
    tag.textContent = text
    return tag
}

function getId(arr){
    return arr.length + 1
}


function randomStart(){
    const states = ['Danny', 'Ron']
    const start = (Math.floor(Math.random() * 2))
    return states[start]
}

function rollRandom(){
    return Math.floor(Math.random() * 6) + 1
}

function headLines(){
    const headLine = addElementWithClass('header', 'game-head-lines')
    const head = addElementWithTextContentAndClass('h1', 'head-line', 'Dice Game')
    const subHead = addElementWithTextContentAndClass('p', 'sub-head', 'Be the first to reach 100 points!')
    headLine.append(head, subHead)
    container.append(headLine)

}

function createPlayer(name, playerNumber){
    const player = addElementWithClass('div', 'player', playerNumber)
    const playerName = addElementWithIdAndText('h2', `name-${playerNumber}`, name)
    const totalScore = addElementWithIdAndText('p', `score-${playerNumber}`, 'Total score')
    const currentTurn = addElementWithIdAndText('p', `turn-${playerNumber}`, 'current turn')
    const counterScore = addElementWithIdAndText('p', `counter-score-${playerNumber}` , '0')
    const counterTurn = addElementWithIdAndText('p', `counter-turn-${playerNumber}`, '0') 
    player.append(
        playerName,
        totalScore,
        currentTurn,
        counterScore,
        counterTurn
    )
    return player
}


function addPlayers(){
    const playersArr = []
    const player1 = createPlayer('Danny','player'+getId(playersArr))
    playersArr.push(player1)
    const player2 = createPlayer('Ron','player'+getId(playersArr))
    playersArr.push(player2)
    const players = addElementWithClass('div', 'players')
    players.append(player1, player2)
    mainGame.append(players)
}


function createCube(cubeNumber){
    const cube = addElementWithClass('div', 'cube', cubeNumber)
    return cube
}

function addCubes(){
    const cubesArr = []
    const cube1 = createCube('cube'+getId(cubesArr))
    cubesArr.push(cube1)
    const cube2 = createCube('cube'+getId(cubesArr))
    cubesArr.push(cube2)
    const cubes = addElementWithClass('div', 'cubes')
    cubes.append(cube1, cube2)
    mainGame.append(cubes)
}

function buttons(){
    const buttonsGame = addElementWithClass('div', 'buttons')
    const roll = addElementWithTextContentAndClass('button', 'roll', 'Roll Dice')
    const pass = addElementWithTextContentAndClass('button', 'pass', 'Pass Turn')
    const startGame = addElementWithTextContentAndClass('button', 'start', 'Press To start')
    buttonsGame.append(roll, pass, startGame)
    mainGame.append(buttonsGame)
}

function roll(){
    const rollBtn = document.querySelector('.roll')
    rollBtn.addEventListener('click', writeToCube())
    
}

function writeToCube(){
    const player1Current = document.getElementById("counter-turn-player1")
    const player2Current = document.getElementById("counter-turn-player1")
    const cube1 = document.querySelector('.cube1')
    const cube2 = document.querySelector('.cube2')
    const num1 = rollRandom()
    const num2 = rollRandom()
    cube1.textContent = num1
    cube2.textContent = num2
    const sum = num1 + num2
    if (num1 === num2) {
        if (player1Current.textContent > 0){
            document.getElementById('counter-score-player1').textContent = 0
        } else {
            document.getElementById('counter-score-player2').textContent = 0
        }
    } else {
        if (player1Current.textContent > 0){
            player1Current.textContent += sum
        } else {
            player2Current.textContent += sum
        }
    }
}

function pass(){
    const passBtn = document.querySelector('.pass')
    passBtn.addEventListener('click', () => {
        
    })
}


function startGame(){
    const start = document.querySelector('.start')
    start.addEventListener('click', () => {

        const result =  randomStart()
        const player1Name = document.getElementById('name-player1')
        if (result === player1Name.textContent){
            alert(`${player1Name.textContent} starts`)
            writeToCube()
        } else {
            alert(document.getElementById('name-player2').textContent + " starts")
            writeToCube()
        }
    })}
    



function main(){
    headLines()
    container.append(mainGame)
    addPlayers()
    addCubes()
    buttons()
    startGame()
    roll()
}

main()
