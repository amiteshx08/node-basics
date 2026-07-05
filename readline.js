// Working with the Readline Module
const readLine = require("readline");

// The readline module allows us to prompt the user , as well as get the user input
const rl = readLine.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let num1 = Math.floor(Math.random() * 10 + 1);
let num2 = Math.floor(Math.random() * 10 + 1);

let ans = num1 + num2;

rl.question(`What is the sum of ${num1} + ${num2} ? \n`, (userInput) => {
  if (userInput.trim() == ans) {
    rl.close();
  } 
  
  else {
    rl.setPrompt("That is the wrong answer try again. \n");
    rl.prompt();
    rl.on("line", (userInput) => {
      
        if (userInput.trim() == ans) {
        rl.close();
      }
      
      else {
        rl.setPrompt(`Your answer ${userInput} is incorrect, try again. \n`);
        rl.prompt();
      }

    });
  }
});

rl.on("close", () => {

  console.log("You\'re goddamn right!");

});
