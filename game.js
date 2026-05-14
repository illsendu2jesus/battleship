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
        this.coordinates = new Map();
        this.missed = [];
        this.hits = 0;

    }

    recordShipCoords(length,start,end){
        let ship = new Ship(length)
        this.coordinates.set(ship,{
            start,
            end
        });
        this.hits += length;
    }

    receiveAttack(xy){

        //let row,col = pairOfCords.split(',');
        //console.log(row,col,this.coordinates)

        for(let [ship,coords] of this.coordinates){

            let {start,end} = coords;

            console.log(this.hits)

            if((xy==start) || (xy==end) || (xy>start&&xy<end)){

                ship.hit();
                this.hits--;
                console.log(this.hits,ship.isSunk())
            }
        }}
}

class Player{
    constructor(){
        this.board = new Gameboard();
    }
}

export {Ship,Gameboard,Player}