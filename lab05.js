/*
AI Usage:
Propmt: Can you check my code 
Response: ChatGPT said I was mising thr math.floor
My changes: I added what was missing
Resoning: I wanted to see if I needed to add something or if I was mising something
What code is AI: I would say nothing but I just used AI's advice to add the math.floor
*/

function askNumber(whatNumber) {
    let userNumber = prompt("Guess 1-10?");

    if (userNumber == whatNumber) {
        $("#output").html("You got it! The number was " + whatNumber + ".");
    } else {
        $("#output").html("Noooooope! The number was " + whatNumber + ".");
    }
}

$("#good-button").click(function () {
  
    let randomNumber = Math.floor(Math.random() * 10) + 1;

    askNumber(randomNumber);
});