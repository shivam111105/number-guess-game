let secret = Math.floor(Math.random() * 100) + 1;

let attempts = 0;

function checkGuess(){

    let input =
        document.getElementById("guess").value;

    let message =
        document.getElementById("message");

    let attemptsText =
        document.getElementById("attempts");

    // CHECK VALID INTEGER

    if(isNaN(input) || input.trim() === ""){

        message.innerHTML =
            "❌ Please enter a valid integer!";

        message.style.color = "red";

        return;
    }

    let guess = parseInt(input);

    // CHECK RANGE

    if(guess < 1 || guess > 100){

        message.innerHTML =
            "⚠️ Enter a number between 1 and 100!";

        message.style.color = "yellow";

        return;
    }

    attempts++;

    attemptsText.innerHTML = attempts;

    // GAME LOGIC

    if(guess < secret){

        message.innerHTML =
            "📉 Too Low! Try a bigger number.";

        message.style.color = "orange";
    }

    else if(guess > secret){

        message.innerHTML =
            "📈 Too High! Try a smaller number.";

        message.style.color = "orange";
    }

    else{

        message.innerHTML =
            `🎉 Correct! You guessed it in ${attempts} tries!`;

        message.style.color = "lightgreen";

        // NEW RANDOM NUMBER

        secret =
            Math.floor(Math.random() * 100) + 1;

        attempts = 0;

        attemptsText.innerHTML = attempts;
    }

    // CLEAR INPUT BOX

    document.getElementById("guess").value = "";
}