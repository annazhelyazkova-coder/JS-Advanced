function ticTacToe(data) {
    let initialDashboard = [
        [false, false, false],
        [false, false, false],
        [false, false, false]
    ]
    let isFirstPlayerTurn = true;

    for(let el of data) {
        let [x, y] = el.split(" ");

        if (initialDashboard[x][y]) {
            console.log(`This place is already taken. Please choose another!`);
            continue;
        }

        let marker = isFirstPlayerTurn ? "X" : "O";

        initialDashboard[x][y] = marker;

        //winner check
        if (checkWinner(initialDashboard, marker)) {
            console.log(`Player ${marker} wins!`);
            return printDashboard(initialDashboard);
        }
        //free space check
        if (checkForFreeSpace(initialDashboard)) {
            console.log(`The game ended! Nobody wins :(`);
            return printDashboard(initialDashboard);
        }
        isFirstPlayerTurn = !isFirstPlayerTurn
    }

    
    function printDashboard(dashboard) {
        dashboard.forEach(row => {
            console.log(row.join("\t")); //табулация
        })
    }

    function checkForFreeSpace(dashboard) {
        return !dashboard.flat().filter(x => !x).length; //тук може some вместо filter
    }


    function checkWinner(dashboard, marker) {
        if (dashboard[0][0] === marker &&
            dashboard[1][1] === marker &&
            dashboard[2][2] === marker) {
            return true;
        } else if  (dashboard[0][2] === marker &&
                    dashboard[1][1] === marker &&
                    dashboard[2][0] === marker) {
            return true;
        }

        for (let i = 0; i < dashboard.length; i++) {
                if (dashboard[i][0] === marker &&
                    dashboard[i][1] === marker &&
                    dashboard[i][2] === marker) {
                    return true;
            } else if (dashboard[0][i] === marker &&
                        dashboard [1][i] === marker &&
                        dashboard [2][i] === marker) {
                     return true;
        }
        return false;
    }
}
}
ticTacToe (["0 1",
    "0 0",
    "0 2", 
    "2 0",
    "1 0",
    "1 1",
    "1 2",
    "2 2",
    "2 1",
    "0 0"]
   );
ticTacToe (["0 0",
    "0 0",
    "1 1",
    "0 1",
    "1 2",
    "0 2",
    "2 2",
    "1 2",
    "2 2",
    "2 1"]   
   );
ticTacToe(["0 1",
    "0 0",
    "0 2",
    "2 0",
    "1 0",
    "1 2",
    "1 1",
    "2 1",
    "2 2",
    "0 0"]
   );