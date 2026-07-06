//                        Guess The Number

let number = Math.floor(Math.random() * 100) + 1;

let guessNumber;
let chance = 0;

do {
    guessNumber = Number(prompt("Enter your guess (1-100):"));
    chance++;

    if (guessNumber > number) {
        console.log("Too High!");
    } 
    else if (guessNumber < number) {
        console.log("Too Low!");
    }

} while (guessNumber !== number);

let score = Math.max(0, 100 - chance);

console.log("🎉 Congratulations!");
console.log("Correct Number: " + number);
console.log("Total Attempts: " + chance);
console.log("Your Score: " + score);