let secret = Math.floor(Math.random() * 10) + 1;

let attempts = 0;

function checkGuess(){

    let input =
        document.getElementById("guess").value;

    let message =
        document.getElementById("message");

    let attemptsText =
        document.getElementById("attempts");

    if(isNaN(input) || input.trim() === ""){

        message.innerHTML =
            "❌ Please enter a valid integer!";

        message.style.color = "red";

        return;
    }

    let guess = parseInt(input);

    attempts++;

    attemptsText.innerHTML = attempts;

    if(guess < secret){

        message.innerHTML = "📉 Too Low!";
        message.style.color = "orange";
    }

    else if(guess > secret){

        message.innerHTML = "📈 Too High!";
        message.style.color = "orange";
    }

    else{

        message.innerHTML =
            `🎉 Correct in ${attempts} tries!`;

        message.style.color = "lightgreen";

        secret =
            Math.floor(Math.random() * 10) + 1;

        attempts = 0;

        attemptsText.innerHTML = attempts;
    }
}