import { renderGrid,addGridsContainer } from "./interface.js";
import { initiatePage,clearPage,players, saveShipsPositions } from "./ships.js";



function setupFirstPlayer() {
    clearPage();
    initiatePage('first');
    
    document.querySelector('.saveButt').addEventListener('click',()=>{
            saveShipsPositions(); 
            setupSecondPlayer()
        });
}

function setupSecondPlayer() {
    clearPage();
    initiatePage('second');

    document.querySelector('.saveButt')
        .addEventListener('click',()=>{ 
            saveShipsPositions();
            startGame()});
}

function startGame() {
    clearPage();
    //console.log(players[0].name,players[1].name)
    addGridsContainer()
    renderGrid(players[0].grid,players[0].name);
    renderGrid(players[1].grid,players[1].name);
}

function addModeButtons() {
    let twoPlayers = document.createElement('button');
    twoPlayers.textContent = '2VS2';

    let onePlayer = document.createElement('button');
    onePlayer.textContent = 'Play vs Computer';

    twoPlayers.addEventListener('click', setupFirstPlayer);

    onePlayer.addEventListener('click', () => {
        clearPage();
        initiatePage('first');

        document.querySelector('.saveButt')
            .addEventListener('click', startGame);
    });

    document.body.append(twoPlayers, onePlayer);
}

addModeButtons();