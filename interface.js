import { Ship,Gameboard,Player } from "./game.js";
import {players} from "./ships.js"


let currentPlayer = 'first';

function addGridsContainer(){
    let container = document.createElement('div');
    container.classList.add('grids-container');

    let body = document.querySelector('body');
    body.appendChild(container);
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
            square.classList.add(cls); 
            square.id = `${r}${c}`;
            grid.appendChild(square);
        }
    }
    //grid.addEventListener('click',)
    let container = document.querySelector('.grids-container')
    container.appendChild(grid);
    grid.addEventListener('click',(e)=>{handleclick(e,grid.id)})
}

function handleclick(e,sym){
    //console.log(e.target.id)
    if(sym!=currentPlayer){
        let ship = e.target.classList[0];
        let hit = e.target.classList[1];
        //console.log(!hit);
        if(!hit){ 
            if(ship=='ship')e.target.classList.add('ship-hit');
            else e.target.classList.add('missed-hit');
            let targetedSquare = e.target.id;
            let result = findTargetedPlayer().receiveAttack(targetedSquare)
            //handleMSG(result);
            currentPlayer = sym;
        }
    }
}

function findTargetedPlayer(){
    if(currentPlayer=='first')return players[0].board;
    return players[1].board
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
    console.log(r,c)
    player.recordShipCoords(width,r.toString(),c.toString());
    console.log(player.coordinates)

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


export {renderGrid,addGridsContainer}

