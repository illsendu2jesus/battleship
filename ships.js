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
        shipToBeDragged = e.target;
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
}

}