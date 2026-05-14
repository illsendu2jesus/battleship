import { Ship,Gameboard,Player } from "./game.js";

let currentPlayer = 'first';
let players = {};


function renderGrid(sketch,player){
    let body = document.querySelector('body');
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
        if(ship=='ship'){
            e.target.classList.add('ship-hit');
            players[sym].receiveAttack(e.target.id)
            //we need ti handle cases for when the player clicks an already hit square
            currentPlayer = sym;
        }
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

createGrid('first')

createGrid('second')

function calculateShipProportions(row,width){
    let start = `${row}${0}`;
    let end = `${row}${width-1}`;
    //console.log(start,end)
    return [start,end];
}


//next step store the players in some staorage so that we can access the ship properties
//ds would look liek this:dict={x:player1;y:player2}