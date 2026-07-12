import { renderGrid,addGridsContainer,createReturnButton } from "./interface.js";
import { initiatePage,clearPage,players, saveShipsPositions, placeShipsRandomly } from "./ships.js";



function setupFirstPlayer() {
    clearPage();
    initiatePage('first');
    
    document.querySelector('.saveButt').addEventListener('click',()=>{
            if(saveShipsPositions()){setupSecondPlayer()}
            
        });
}

function setupSecondPlayer() {
    clearPage();
    initiatePage('second');

    document.querySelector('.saveButt')
        .addEventListener('click',()=>{ 
            if(saveShipsPositions()){startGame()}
        });
}

function startGame() {
    clearPage();
    //console.log(players[0].name,players[1].name)
    addGridsContainer()

    
    renderGrid(players[0].grid,players[0].name);
    renderGrid(players[1].grid,players[1].name);

    //console.log(players[0].board.hits,players[1].board.hits);

    createReturnButton(addModeButtons);

}

function addModeButtons() {

    clearPage()
    let twoPlayers = document.createElement('button');
    twoPlayers.textContent = '2VS2';

    let onePlayer = document.createElement('button');
    onePlayer.textContent = 'Play vs Computer';

    twoPlayers.addEventListener('click', setupFirstPlayer);

    onePlayer.addEventListener('click', () => {
        clearPage();
        initiatePage('first');

        document.querySelector('.saveButt')
            .addEventListener('click',()=>{
                saveShipsPositions();
                placeShipsRandomly();
                console.log(players)
                startGame();
            });
    });

    document.body.append(twoPlayers, onePlayer);
}

addModeButtons();

//export {addModeButtons};