let gameNum =3;
let UserNum =prompt("Guess a number between 0 to 10");

// Array of colors to change background
let colors = ["red", "green", "blue", "yellow", "pink", "purple"];

// Loop until the user guesses the correct number
while (UserNum != gameNum) {
    UserNum =prompt("You entered a WRONG NUMBER ! Guess again..😢🫣");
}
// When the user guesses correctly
let winText = document.createElement("h1");
winText.textContent = "CONGRATS..! YOU GUESSED IT RIGHT 🥳🎉";
let winText = document.createElement("h1");
winText.textContent = "CONGRATS..! YOU GUESSED IT RIGHT 🥳🎉";
document.body.appendChild(winText);
for (let i = 0; i < colors.length; i++) {
    setInterval(function() {
        document.body.style.backgroundColor = colors[i];
    },1000);
}


