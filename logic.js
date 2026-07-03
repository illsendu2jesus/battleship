import { initiatePage,clearPage } from "./ships.js";


function setupFirstPlayer() {
    clearPage();
    initiatePage('first');

    document.querySelector('.saveButt')
        .addEventListener('click', setupSecondPlayer);
}

function setupSecondPlayer() {
    clearPage();
    initiatePage('second');

    document.querySelector('.saveButt')
        .addEventListener('click', startGame);
}

function startGame() {
    clearPage();
    console.log("Game starts");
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