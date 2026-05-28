from flask import Flask, render_template, request
import random

app = Flask(__name__)

secret = random.randint(1, 100)
attempts = 0

@app.route("/", methods=["GET", "POST"])
def home():
    global secret
    global attempts

    message = ""
    color = "white"

    if request.method == "POST":

        user_input = request.form["guess"]

        # CHECK IF INTEGER
        if not user_input.isdigit():
            message = "❌ Please enter a valid integer!"
            color = "red"

        else:
            guess = int(user_input)
            attempts += 1

            if guess < secret:
                message = "📉 Too Low!"
                color = "orange"

            elif guess > secret:
                message = "📈 Too High!"
                color = "orange"

            else:
                message = f"🎉 Correct! You guessed in {attempts} tries!"
                color = "lightgreen"

                secret = random.randint(1, 10)
                attempts = 0

    return render_template(
        "index.html",
        message=message,
        color=color,
        attempts=attempts
    )

if __name__ == "__main__":
    app.run(debug=True)