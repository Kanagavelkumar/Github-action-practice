// sample.js

// 1. Variables & Constants
const appName = "Sample Apps";
let counter = 0;

// 2. Function (Arrow Syntax)
const greetUser = (name = "Guest") => {
  return `Welcome to ${appName}, ${name}!`;
};

// 3. Array & Array Methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((num) => num * 2);

// 4. Object
const user = {
  id: 101,
  name: "Alex",
  isActive: true,
  incrementLogin() {
    counter += 1;
    console.log(`${this.name} logged in. Total logins: ${counter}`);
  },
};

// 5. Execution
console.log(greetUser(user.name));
console.log("Doubled numbers:", doubled);
user.incrementLogin();

// 6. Simple Async Example
const fetchData = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Data loaded successfully!"), 1000);
  });
};

fetchData().then((message) => console.log(message));
