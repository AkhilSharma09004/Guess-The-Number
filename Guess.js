let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const input = document.getElementById("guessInput");
const message = document.getElementById("message");
const attemptText = document.getElementById("attempts");
const checkBtn = document.getElementById("checkBtn");
const restartBtn = document.getElementById("restartBtn");

checkBtn.addEventListener("click", function () {

    const guess = Number(input.value);

    if (guess < 1 || guess > 100) {
        message.textContent = "Enter a number between 1 and 100";
        return;
    }

    attempts++;
    attemptText.textContent = attempts;

    if (guess > randomNumber) {
        message.textContent = "📈 Too High";
    }
    else if (guess < randomNumber) {
        message.textContent = "📉 Too Low";
    }
    else {
        message.textContent = `🎉 Correct! You guessed it in ${attempts} attempts.`;
        checkBtn.disabled = true;
    }

    input.value = "";
    input.focus();
});

restartBtn.addEventListener("click", function () {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    attemptText.textContent = 0;
    message.textContent = "";
    input.value = "";
    checkBtn.disabled = false;
    input.focus();
});