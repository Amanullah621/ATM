const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const correctPIN = 1234;
let balance = 15000;

// Function to start ATM
function startATM() {
  rl.question("Enter PIN: ", (pinInput) => {
    if (parseInt(pinInput) === correctPIN) {
      console.log("✅ PIN accepted.\n");
      withdraw();
    } else {
      console.log("❌ Incorrect PIN. Try again.\n");
      startATM(); // ask again
    }
  });
}

// Function to handle withdrawals
function withdraw() {
  rl.question("Enter withdrawal amount (or type 'exit' to quit): ", (amountInput) => {
    if (amountInput.toLowerCase() === "exit") {
      console.log("💳 Thank you for using our ATM!");
      rl.close();
      return;
    }

    const amount = parseInt(amountInput);

    // Validation conditions
    if (isNaN(amount)) {
      console.log("❌ Invalid input! Please enter a number.\n");
    } else if (amount > balance) {
      console.log("❌ Insufficient balance!\n");
    } else if (amount % 500 !== 0) {
      console.log("❌ Invalid amount! Must be multiple of 500.\n");
    } else {
      balance -= amount;
      console.log(`✅ Transaction successful! Withdrawn: Rs. ${amount}`);
      console.log(` New balance: Rs. ${balance}\n`);
    }

    // Loop again
    withdraw();
  });
}

// Start program
startATM();
