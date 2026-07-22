
import { Player } from "./classes.js";
import { startGame,mode } from "./main.js";

let shipToBeDragged;

let player = null;
let players = [];

let currentPlayerShips = [];

const grid = Array.from({ length: 10 }, () => Array(10).fill(','));


function createShip(length,index){
    let sq = 40;
    let ship = document.createElement('div');

    for(let i =0;i<length;i++){
        let square = document.createElement('div');
        square.classList.add('ship-part')
            square.style.width = sq+"px";
            square.style.height = sq+"px";
            square.style.border = "0.3px solid black";

            square.style.backgroundColor = "#FFD700"

            ship.appendChild(square);
    }

    ship.style.marginBottom = '20px';
    ship.setAttribute('draggable',true);
    ship.id = `ship-${index}`;
    ship.dataset.length = length;

    ship.addEventListener('dragstart',(e)=>{
        shipToBeDragged = e.currentTarget;
    })
    ship.addEventListener('dragend', () => {
    shipToBeDragged = null;
});
    return ship;
}

function placeShips(){
    let shipsContainer = document.createElement('div');
    shipsContainer.classList.add('shipsContainer');
    let lengths = [2,2,3,4,5];
    for (let i = 0; i < lengths.length; i++) {
    let ship = createShip(lengths[i], i);
    shipsContainer.appendChild(ship);
}
    let body = document.querySelector('body');
    body.appendChild(shipsContainer);
    
}


function createCanvasToPlaceShips(){
    let canvas = document.createElement('div');
    canvas.classList.add('canvas');

    let height = 10;
    let sq = 40;

    for(let r = 0;r<height;r++){
        for(let c = 0;c<height;c++){
            let square = document.createElement('div');
            square.style.width = sq+"px";
            square.style.height = sq+"px";
            square.style.border = "0.3px solid black";
            square.id = `${r}${c}`;
            canvas.appendChild(square);
        }
    }
    

    
    let body = document.querySelector('body');
    body.appendChild(canvas);

    canvas.addEventListener('dragover',(e)=>{
        e.preventDefault()
        //console.log(e.target)
    });

    canvas.addEventListener("drop", (e) => {
        e.preventDefault();

         const square = e.target.closest("div[id]");
        if (!square) return;

        if (!shipToBeDragged) return;

        dropShipOnBoard(Number(square.id))
        
});

    
}

function checkSurrounding(square,lastSquare){
    let firstRw = Math.max(0,Math.trunc(square/10)-1);
    let lastRw = Math.min(Math.trunc(square/10)+1,9) + 1;
    let rigth = Math.max(0, (square % 10) - 1);  ;
    let left = Math.min(9, (lastSquare % 10) + 1);

    for(let r = firstRw;r<lastRw;r++){
        for(let c = rigth;c<=left;c++){
            let sq = grid[r][c];
            if(sq=='ship'){
                return false
            }
        }
    }
    return true
}

//morgen:make an array of board and check against it for hips instead of doing it by querying from dom
//also the dragging probelm and solution proposed by gpt
function dropShipOnBoard(lastSquare){

    let firstSquare = lastSquare - Number(shipToBeDragged.dataset.length)+1;
    //console.log(shipToBeDragged.parent)
    if(Math.trunc(firstSquare/10)!=Math.trunc(lastSquare/10) || firstSquare<0){

    }
    else if(!checkSurrounding(firstSquare,lastSquare)){

    }
    else{

    let row  = grid[Math.trunc(firstSquare/10)];
    
    for(let square = firstSquare;square<lastSquare+1;square++){
        row[square%10] = 'ship';
        //console.log(grid);
        let id = square  < 10 ? `0${square}` : `${square}`;
        //console.log(square,lastSquare,shipToBeDragged);
        let target = document.getElementById(id);
        target.classList.add('ship');
        //console.log(target,id)
        /*let isShip = target.classList[0];
        
        if(!isShip){
            target.classList.add('ship');
        }*/

    }
        let parent = shipToBeDragged.parentNode;
        parent.removeChild(shipToBeDragged);

        
        //console.log(grid)
        currentPlayerShips.push([Number(shipToBeDragged.dataset.length),firstSquare,lastSquare]);
        
}

}


function createButtons(){
    let clearButt = document.createElement('button');
    let saveButt = document.createElement('button');

    clearButt.textContent = 'clear';
    saveButt.textContent = 'save';
    saveButt.classList.add('saveButt')

    clearButt.addEventListener('click',()=>{clearBoard()});
    saveButt.addEventListener('click',()=>{

        let result = saveShipsPositions()

        if (!result) return;

if (mode == 'one') {
    placeShipsRandomly();
    startGame();
}
else {
    if (players.length === 1) {
        clearPage();
        initiatePage('second');
    }
    else if (players.length === 2) {
        clearPage();
        startGame();
    }
}
    });

    let body = document.querySelector('body');

    let boardButtons = document.createElement('div');
    boardButtons.classList.add('board-buttons');


    boardButtons.appendChild(clearButt);
    boardButtons.appendChild(saveButt);

    body.appendChild(boardButtons)

}

function clearBoard(){
    clearPage();
    initiatePage();
}

function clearGrid(){
     for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
        grid[r][c] = ',';
    }
}
}

function saveShipsPositions(){
    
    if(currentPlayerShips.length!=5){return false}
    for(let ship of currentPlayerShips){
        let l = ship[0] , r =ship[1], c = ship[2];
        player.board.recordShipCoords(l,r,c);
        //console.log(player.board.coordinates,player.board.hits);
    }
    
    player.setGrid(grid.map(row => [...row]));
    players.push(player);
    player = null;
    return true
}


function clearPage(){
    let body = document.querySelector('body');

    while(body.firstChild){
        body.removeChild(body.firstChild);
    }
}

function initiatePage(name){

    console.log(name,player)

    currentPlayerShips = [];
    clearGrid();
    //console.log(grid);
    
    if(player==null)player = new Player(name);
    //console.log(players)
    
    placeShips()
    createCanvasToPlaceShips();
    createButtons();
}

function placeShipsRandomly(){

    player = new Player('computer');


    //console.log("random placement started");
    clearGrid();
    let sizes = [2,2,3,4,5];
    let attempts = 0;

    while(sizes.length > 0 &&  attempts < 1000){

        attempts++;

        let start = Math.floor(Math.random() * 100);
        let size = sizes[0];
        let end = start + size - 1;


        // prevent crossing rows
        if(Math.trunc(start / 10) != Math.trunc(end / 10)){
            continue;
        }


        if(checkSurrounding(start,end)){

            let row = grid[Math.trunc(start / 10)];

            for(let col = start; col <= end; col++){
                row[col % 10] = 'ship';
            }

            player.board.recordShipCoords(size,start,end);

            sizes.shift();
        }
    }

    players.push(player);
    players[1].setGrid(grid.map(row => [...row]));

    player = null;

    //console.log(grid,sizes.length);
}
//initiatePage(currentPlayer);
export {initiatePage,clearPage,players,placeShipsRandomly, mode};
//initiatePage(name)

//for now this file is functionally complete,i might in the future add vertical positiong for ships and some css and code review
