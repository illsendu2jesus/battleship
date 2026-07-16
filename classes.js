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
            return true
        }
        return false
    }
}

class Gameboard{

    constructor(){
        this.coordinates = new Map();
        this.missed = [];
        this.hits = 0;
        this.recentShipHit;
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
        this.recentShipHit = false;
        this.hit = false;

        for(let [ship,coords] of this.coordinates){

            let {start,end} = coords;

            if(xy<10)xy = String(xy % 10);

            console.log(xy)

            if(xy>=start&&xy<=end){

                ship.hit();
                console.log('attack received');
                this.hits--;
                this.hit = true;
                
                if(ship.isSunk()) this.recentShipHit = true;

            }
        }
        if(!this.hit)this.missed.push(xy)
    }
}

class Player{
    constructor(name){
        this.board = new Gameboard();
        this.name = name;
        this.grid = null;
    }

    setGrid(grid){
        this.grid = grid;
    }
}

export {Ship,Gameboard,Player}