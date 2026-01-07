window.onload = function () {
    let board = document.getElementById('board');
    let guessButton = this.document.getElementById('guessButton');
    let guessInput = this.document.getElementById('guessInput');
    let newGameButton = this.document.getElementById('newGameButton');

    // Exercise 1: Randomize the target word
    let words = ['table', 'chair', 'piano', 'mouse', 'house', 'plant', 'brain', 'cloud', 'beach', 'fruit'];
    let word = words[Math.floor(Math.random() * words.length)];
    let tries = 0;
    let gameOver = false;

    function initBoard() {
        board.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            let row = document.createElement('div');
            row.classList.add('row');
            board.append(row);

            for (let j = 0; j < 5; j++) {
                let cell = document.createElement('div');
                cell.classList.add('cell');
                cell.setAttribute('data-row', i);
                cell.setAttribute('data-column', j);
                row.append(cell);
            }
        }
    }

    initBoard();

    // Exercise 5: Keyboard support
    guessInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            guessButton.click();
        }
    });

    guessButton.addEventListener('click', function () {
        if (gameOver == true)
        {
            alert("Game is already over");
            return;
        }

        let guess = guessInput.value;

        // Exercise 2: Input validation
        if (!guess || guess.length !== 5) {
            alert("Please enter exactly 5 letters!");
            return;
        }

        for (let i = 0; i < 5; i++) 
        {
            let currentCell = document.querySelector(
                `[data-row="${tries}"][data-column="${i}"]`
            );
            let currentLetter = document.createTextNode(guess[i]);
            currentCell.append(currentLetter);

            if (guess[i] == word[i]) 
            {
                //green cell, letter on right position
                currentCell.classList.add('green');
            }
            else
            {
                if (word.indexOf(guess[i]) < 0)
                {
                    //red cell, letter not found
                    currentCell.classList.add('red');
                }
                else
                {
                    //yellow cell
                    currentCell.classList.add('yellow');
                }
            }
        }
        if (word == guess)
        {
            alert("You won");
            gameOver = true;
            // Exercise 4: Show New Game button
            newGameButton.style.display = 'block';
            return;
        };
        if (tries == 5)
        {
            // Exercise 6: Display correct word on loss
            alert("You lost! The word was: " + word.toUpperCase());
            gameOver = true;
            // Exercise 4: Show New Game button
            newGameButton.style.display = 'block';
            return;
        }

        tries++;
        guessInput.value = '';
    })

    // Exercise 4: New Game button functionality
    newGameButton.addEventListener('click', function() {
        word = words[Math.floor(Math.random() * words.length)];
        tries = 0;
        gameOver = false;
        guessInput.value = '';
        newGameButton.style.display = 'none';
        initBoard();
    });
}