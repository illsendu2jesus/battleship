class Ship{
    constructor(length){
        this.length = length;
        this.hitsNum = 0;
        this.sunk = false;
    }
    hit(){
        this.hitsNum++;
        this.isSunk();
    }
    isSunk(){
        if(this.hitsNum==this.length){
            this.sunk = true;
            //return true
        }
        //return false
    }
}

class Gameboard{

    constructor(){
        this.coordinates = {};
        this.missed = [];
        this.hits = 0;

    }

    recordShipCoords(length,start,end){
        let ship = new Ship(length)
        this.coordinates[ship]={
            start:start,
            end:end,}
        this.hits += length;
    }

    receiveAttack(pairOfCords){

        let row,col = pairOfCords.split(',');

        for(let ship in this.coordinates){
            let start = this.coordinates[ship].start;
            let end = this.coordinates[ship].end;

            if(row==start[0]){
                if((col==start[2]) || (col==end[2]) || (col>start[2]&&col<end[2])){
                    ship.hit();
                    this.hits--;
                }
            }
            else{
                this.missed.push(pairOfCords)
            }
        }
    }
}

class Player{
    constructor(){
        this.board = Gameboard();
    }
}

export {Ship,Gameboard,Player}