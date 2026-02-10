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

function addElementWithId(tag, tagId){
    const element = createHtmlElement(tag)
    element.id = tagId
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
    const playerState = addElementWithClass('div', 'player-state')
    const totalScore = addElementWithIdAndText('p', `score-${playerNumber}`, 'Total score')
    const counterScore = addElementWithIdAndText('p', `counter-score-${playerNumber}` , '0')
    const currentTurn = addElementWithIdAndText('p', `turn-${playerNumber}`, 'current turn')
    const counterTurn = addElementWithIdAndText('p', `counter-turn-${playerNumber}`, '0') 
    playerState.append(
        totalScore,
        counterScore,
        currentTurn,
        counterTurn
    )
    player.append(
        playerName,
        playerState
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
    const cube = addElementWithId('div', cubeNumber)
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

function structureMain(){
    headLines()
    container.append(mainGame)
    addPlayers()
    addCubes()
    buttons()
}

structureMain()
