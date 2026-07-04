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

                if(this.hits==0){
                    return 'end'
                }

                else if(ship.isSunk()) return 'sunk'
                else{return 'hit'}
                //console.log(this.hits,ship.isSunk())
            }
            else{
                this.missed.push(xy);
                return 'missed'
            }
        }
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