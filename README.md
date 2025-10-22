# Calculator

> A simple and responsive web-based calculator built with HTML, CSS, and JavaScript.

---

## Live Demo

* **Live Link:** [https://arman685913.github.io/calculator/](https://arman685913.github.io/calculator/)
* **Repository:** [https://github.com/arman685913/calculator.git](https://github.com/arman685913/calculator.git)

---

## Description

This project is a clean and modern calculator that performs basic arithmetic operations. It was created as a front-end practice project using only vanilla JavaScript, with a focus on functionality, responsiveness, and simplicity.

---

## Features

* Perform addition, subtraction, multiplication, and division.
* Real-time display update while typing.
* Clear (AC) and Delete (⌫) functionality.
* Responsive design for  mobile screens.
* Simple, elegant UI built with TailwindCSS (optional).

---

## Technologies Used

* HTML5
* CSS3 / TailwindCSS
* Vanilla JavaScript (DOM Manipulation)

---

## Folder Structure

```
/calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How It Works

* User clicks or types numbers and operators.
* The expression is evaluated using JavaScript.
* Result is shown instantly on screen.

Example logic:

```javascript
document.getElementById('btn-equal').addEventListener('click', () => {
    const input = display.value;
    if (!input) return;
    const expr = input.replace(/x/g, '*').replace(/÷/g, '/');

    try {
        result.value = eval(expr);
    } catch {
        result.value = 'Error';
    }
});
```

---

## Installation

1. Clone this repository:

```bash
git clone https://github.com/arman685913/calculator.git
cd calculator
```

2. Open `index.html` in your browser.

---

## Author

**Arman Farazi**
GitHub: [@arman685913](https://github.com/arman685913)

---

## License

This project is open-source.
