
import { Player } from "./game.js";

let shipToBeDragged;

let player = new Player('human');
let currentPlayerShips = [];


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

    ship.addEventListener('dragstart',(e)=>{
        shipToBeDragged = e.target;
    })
    
    return ship;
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

    let firstSquare = lastSquare - Number(shipToBeDragged.id)+1;
    //console.log(shipToBeDragged.parent)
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
        let parent = shipToBeDragged.parentNode;
        parent.removeChild(shipToBeDragged);

        currentPlayerShips.push([Number(shipToBeDragged.id),firstSquare.toString(),lastSquare.toString()]);
}


}


function createButtons(){
    let clearButt = document.createElement('button');
    let saveButt = document.createElement('button');

    clearButt.textContent = 'clear';
    saveButt.textContent = 'save';

    clearButt.addEventListener('click',()=>{
        
        clearBoard()});
    saveButt.addEventListener('click',()=>{
        saveShipsPositions()
    });

    let body = document.querySelector('body');

    body.appendChild(clearButt);
    body.appendChild(saveButt);

}

function clearBoard(){
    clearPage();
    reinitiatePage();
}

function saveShipsPositions(){
    //console.log(currentPlayerShips);
    for(let ship of currentPlayerShips){
        let l = ship[0] , r =ship[1], c = ship[2];
        player.board.recordShipCoords(l,r,c);
        console.log(player.board.coordinates,player.board.hits);
    }
    
}

function reinitiatePage(){
    initiatePage();
    currentPlayerShips = [];
}

function clearPage(){
    let body = document.querySelector('body');

    while(body.firstChild){
        body.removeChild(body.firstChild);
    }
}

function initiatePage(){
    placeShips()
    createCanvasToPlaceShips();
    createButtons();
}


initiatePage()

//for now this file is functionally complete,i might in the future add vertical positiong for ships and some css and code review
