import { renderGrid,addGridsContainer,createReturnButton } from "./interface.js";
import { initiatePage,clearPage,players} from "./ships.js";

let mode;

function setupFirstPlayer() {
    clearPage();
    initiatePage('first');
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

    twoPlayers.addEventListener('click',()=> {
        mode = 'two'
        setupFirstPlayer()});

    onePlayer.addEventListener('click', () =>{
        mode = 'one';
        console.log('first');
        setupFirstPlayer()});

    document.body.append(twoPlayers, onePlayer);
}

addModeButtons();

export {startGame,mode};