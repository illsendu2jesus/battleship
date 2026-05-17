import { Ship,Gameboard,Player } from "./game.js";

let currentPlayer = 'first';
let players = {};


function renderGrid(sketch,player){
    let body = document.querySelector('.grids-container');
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
            square.classList.add(cls); // here we wanna satrt creatinf ships
            square.id = `${r}${c}`;
            grid.appendChild(square);
        }
    }
    //grid.addEventListener('click',)
    body.appendChild(grid);
    grid.addEventListener('click',(e)=>{handleclick(e,grid.id)})
}

function handleclick(e,sym){
    //console.log(e.target,sym)
    if(sym!=currentPlayer){
        let ship = e.target.classList[0];
        let hit = e.target.classList[1];
        //console.log(!hit);
        if(!hit){
            if(ship=='ship')e.target.classList.add('ship-hit');
            else e.target.classList.add('missed-hit');
            let result = players[sym].receiveAttack(e.target.id)
            handleMSG(result);
            currentPlayer = sym;
        }
    }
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

function placeShips(){
    let shipsContainer = document.createElement('div');
    shipsContainer.classList.add('shipsContainer');
    let lengths = [2,2,3,4,5];
    for(let length of lengths){

        let ship = createShip(length);
        shipsContainer.appendChild(ship);

    }

    let body = document.querySelector('body');
    body.appendChild(shipsContainer);
    
}

let shipToBeDragged;

function createShip(length){
    let sq = 40;
    let ship = document.createElement('div');

    for(let i =0;i<length;i++){
        let square = document.createElement('div');
        square.classList.add('ship-part')
            square.style.width = sq+"px";
            square.style.height = sq+"px";
            square.style.border = "0.3px solid black";

            ship.appendChild(square);
    }

    ship.style.marginBottom = '20px';
    ship.setAttribute('draggable',true);
    ship.setAttribute('id',length)

    ship.addEventListener('drag',(e)=>{
        shipToBeDragged = e.target.id;
    })
    

    return ship;
}

placeShips()
createCanvasToPlaceShips();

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

        dropShipOnBoard(Number(e.target.id))
        
});

    
}

function dropShipOnBoard(lastSquare){

    let firstSquare = lastSquare - Number(shipToBeDragged)+1;
    //console.log(firstSquare,lastSquare)
    if(Math.trunc(firstSquare/10)!=Math.trunc(lastSquare/10) || firstSquare<0){

    }
    else{
    
    for(let square = firstSquare;square<lastSquare+1;square++){
        let id = square  < 10 ? `0${square}` : `${square}`;
        //console.log(square,lastSquare,shipToBeDragged);
        let target = document.getElementById(id);
        //console.log(target,id)
        let isShip = target.classList[0];
        
        if(!isShip){
            target.classList.add('ship');
        }

    }
}

}

