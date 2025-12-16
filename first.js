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

// center text
winText.style.position = "absolute";
winText.style.top = "50%";
winText.style.left = "50%";
winText.style.transform = "translate(-50%, -50%)";
winText.style.textAlign = "center";
winText.style.fontSize = "3rem";
winText.style.color = "black";

document.body.appendChild(winText);

// background color change
let i = 0;
setInterval(() => {
    document.body.style.backgroundColor = colors[i];
    i = (i + 1) % colors.length;
}, 1000);




