# ATM Interface

A modern ATM web interface built with HTML, CSS, JavaScript, and Java classes to demonstrate object-oriented programming. The project simulates deposit, withdrawal, balance check, and reset features with a polished banking-themed UI.

## Features

- Responsive ATM interface with glassmorphism styling
- Initial balance set to ₹10,000
- Deposit money
- Withdraw money
- Check balance
- Reset account to initial balance
- Transaction history with date and time
- Success and error alerts for validation
- Input validation for empty, invalid, or negative amounts

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Java (Object-Oriented Programming)

## Folder Structure

```
ATM-Interface/
├── index.html
├── style.css
├── script.js
├── BankAccount.java
├── ATM.java
└── README.md
```

## How to Run the Project in VS Code

1. Open the project folder in VS Code.
2. Open `index.html` and use Live Server or open it directly in your browser.
3. To compile Java classes, open a terminal in the project folder and run:

```bash
javac BankAccount.java ATM.java
```

4. The web interface runs purely in the browser and simulates Java-style banking logic via JavaScript.

## Notes

- The Java classes are included to demonstrate OOP design and can be compiled with Java, while the front-end uses JavaScript to simulate ATM operations.
- The UI is mobile-friendly and built with smooth hover and transition effects.
