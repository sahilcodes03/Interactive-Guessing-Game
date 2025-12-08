let gameNum =3;
let UserNum =prompt("Guess a number between 0 to 10");

// let text1 = document.createElement("p");
// text1.innerHTML = "Hello...Sahil..!";
// document.body.appendChild(text1);

// let myHead = document.createElement("h1");
// myHead.textContent = "Hello world";
// document.body.appendChild(myHead);

// let myLink = document.createElement("a");
// myLink.href = "https://www.google.com/images/?%dogs";
// myLink.innerHTML = "open URL";
// myLink.addEventListener("click", function(event) {
//     event.preventDefault();
//     open("https://www.google.com/images/?%dogs", "_blank");
// });

// document.body.appendChild(myLink);


while (UserNum != gameNum) {
    UserNum =prompt("You entered a WRONG NUMBER ! Guess again..😢🫣");
}
console.log("CONGRATS! You guessed the RIGHT NUMBER!👌🙌🎉🎊");


