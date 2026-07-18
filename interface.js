
import {players} from "./ships.js"
//import { addModeButtons } from "./logic.js";


let currentPlayer;
let game;

function addGridsContainer(){ 
    game= true;
    currentPlayer = 'first';

    let container = document.createElement('div');
    container.classList.add('grids-container');

    let msg = document.createElement('p');
    msg.classList.add('msg');

    let body = document.querySelector('body');
    body.appendChild(container);
    body.appendChild(msg);

}

function createReturnButton(func){
    let body = document.querySelector('body');
    let returnButton = document.createElement('button');
    returnButton.textContent = 'back to menu';
    returnButton.addEventListener('click',()=>{
        players.length = 0;
        func()
    });

    body.appendChild(returnButton)
}

function renderGrid(sketch,player){
    //let body = document.querySelector('body');
    //console.log(body,sketch)
    let grid = document.createElement('div');
    grid.classList.add('grid');
    grid.id = player;

    let height = 10;
    let sq = 40;

    for(let r = 0;r<height;r++){
        for(let c = 0;c<height;c++){
            let square = document.createElement('div');
            square.style.width = sq+"px";
            square.style.height = sq+"px";
            square.style.border = "0.3px solid black";
            let cls = sketch[r][c];
            //console.log(cls)
            square.classList.add(cls[0]); // ensure we add a letter marking a ship 
            square.id = `${r}${c}`;
            grid.appendChild(square);
        }
    }
    //grid.addEventListener('click',)
    let container = document.querySelector('.grids-container')
    container.appendChild(grid);
    grid.addEventListener('click',(e)=>{if(game)handleclick(e,grid.id)})
}
function handleclick(e,sym){
    //console.log(e.target.id)
    if(sym!=currentPlayer){
        let ship = e.target.classList[0];
        let hit = e.target.classList[1];
        //console.log(!hit);
        if(!hit){ 

            let successfullHit;
            if(ship=='s'){e.target.classList.add('ship-hit');
                successfullHit = true;
            }
            else{ e.target.classList.add('missed-hit');
                successfullHit = false;
            }

            let targetedSquare = Number(e.target.id);
            findTargetedPlayer().receiveAttack(targetedSquare)
            displayCurrentGameState(successfullHit);

            currentPlayer = sym;
        }
        //console.log(players,currentPlayer)
        if(currentPlayer=='computer')chooseSquareForComputer();
    }
}

function findTargetedPlayer(){
    if(currentPlayer=='first')return players[1].board;
    return players[0].board
}

function handleMSG(msg){
    let holder = document.querySelector('.msg');
    if(msg=='end'){
        holder.textContent = `${currentPlayer} player WINS !`;
    }
    else if(msg=='sunk'){
        holder.textContent = `${currentPlayer} palyer successfully sank an enemy ship`;
    }
    else if(msg=='hit'){
        holder.textContent = `${currentPlayer} player hit an enemy ship`;
    }
    else{
        holder.textContent = `${currentPlayer} player'shot went into water`;
    }
}

function displayCurrentGameState(hit){

    let holder = document.querySelector('.msg');
    //console.log(findTargetedPlayer().hits);
    //console.log(currentPlayer,findTargetedPlayer())

    if(findTargetedPlayer().hits==0){
        holder.textContent = `${currentPlayer} player WINS !`;
        game = false;
    }
    else if(findTargetedPlayer().recentShipHit==true){
        holder.textContent = `${currentPlayer} palyer successfully sank an enemy ship`;
    }
    else if(hit){
        holder.textContent = `${currentPlayer} player hit an enemy ship`;
    }
    else{
        holder.textContent = `${currentPlayer} player'shot went into water`;
    }

}

function chooseSquareForComputer(){
    let randomSquare = Math.floor(Math.random() * 100);
    let targetSquare = document.querySelector('#first').children[randomSquare];

    //console.log(players[1].board.missed)

    if(players[1].board.missed.includes(String(randomSquare))||targetSquare.classList.contains('missed-hit')||targetSquare.classList.contains('ship-hit')){
        chooseSquareForComputer()
    }

    setTimeout(() => {
        targetSquare.click();
    }, 800); // delay in milliseconds
}


function placeShipAtRandomLocation(side,location){

    let ships = 5;
    const num = Math.floor(Math.random() * ships) + 1;

}

function createGrid(symbol){

    const grid = Array.from({ length: 10 }, () => Array(10).fill(','));
    //create the players objectsv to handle score hits
    let player = new Gameboard();
    players[symbol] = player;
    

    //let row = grid[2];
    let width = 4;

    createRandomShips(grid[2],width);
    let [r,c] = [...calculateShipProportions(2,width)]
    //console.log(r,c)
    player.recordShipCoords(width,r.toString(),c.toString());
    //console.log(player.coordinates)

    //createRandomShips(grid[8],5);

    renderGrid(grid,symbol);


}

//function to just populate for demo then replaced with actual functional function
function createRandomShips(row,len){
    for(let i = 0 ;i<len;i++){
        row[i] = 'ship';
    }

}

//createGrid('first')
//createGrid('second')

function calculateShipProportions(row,width){
    let start = `${row}${0}`;
    let end = `${row}${width-1}`;
    //console.log(start,end)
    return [start,end];
}


export {renderGrid,addGridsContainer,createReturnButton}

