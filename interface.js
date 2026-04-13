function renderGrid(sketch){
    let body = document.querySelector('body');
    let grid = document.createElement('div');
    grid.classList.add('grid')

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
            grid.appendChild(square);
        }
    }
    body.appendChild(grid)
}

function placeShipAtRandomLocation(side,location){

    let ships = 5;
    const num = Math.floor(Math.random() * ships) + 1;

}

function createGrid(symbol){

    const grid = Array.from({ length: 10 }, () => Array(10).fill(symbol));
    createRandomShips(grid[2],4);
    createRandomShips(grid[8],5);

    console.log(grid)
    renderGrid(grid);


}

//function to just populate for demo then replaced with actual functional function
function createRandomShips(row,len){
    for(let i = 0 ;i<len;i++){
        row[i] = row[i].toUpperCase();
    }
}

createGrid("s")

createGrid("c")