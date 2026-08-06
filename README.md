# Login Page – Frontend

A responsive login page built using **HTML5, CSS3, and JavaScript** to practice frontend development concepts such as form handling, DOM manipulation, client-side validation, Flexbox, and browser LocalStorage.

This project focuses on building the frontend authentication interface from scratch. Backend authentication and database integration will be added in a later version.

## Features

- Responsive login interface
- Email and password input fields
- Client-side form validation
- Email format validation using Regular Expressions (Regex)
- Minimum password length validation
- Remember Me functionality using LocalStorage
- Automatic input focus for invalid fields
- Form submission handling using JavaScript events
- Prevention of default form submission using `preventDefault()`
- Form reset after successful validation
- Responsive layout using CSS Flexbox
- Gradient/background styling
- Hover and focus effects
- Browser console logging for development and debugging

## Technologies Used

- **HTML5** – Page structure and login form
- **CSS3** – Styling, responsive design, animations, and visual effects
- **Flexbox** – Layout and alignment
- **JavaScript (ES6)** – Form handling and validation
- **DOM Manipulation** – Accessing and controlling HTML elements
- **Regular Expressions (Regex)** – Email format validation
- **LocalStorage** – Remembering the user's email
- **Browser DevTools** – Testing and debugging

## Project Structure

```text
login-page/
│
├── index.html
├── styles.css
├── script.js
│
└── assets/
    └── images/
```

## JavaScript Concepts Practiced

This project was built as a hands-on exercise to strengthen core JavaScript concepts, including:

- `document.getElementById()`
- `addEventListener()`
- `preventDefault()`
- `.value`
- `.checked`
- `.focus()`
- `.trim()`
- Form validation
- Functions and return values
- Conditional statements
- Regular expressions
- LocalStorage
- Console debugging
- Form reset

## Validation Flow

```text
User enters credentials
        ↓
Clicks Login
        ↓
JavaScript handles submit event
        ↓
Validate email and password
        ↓
Check email format
        ↓
Check password length
        ↓
Handle Remember Me option
        ↓
Validation successful
```

## Running the Project

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Open `index.html` directly in a browser or run it using the VS Code Live Server extension.
4. Enter an email and password to test the validation.

## Current Status

**Frontend Login Page – Completed (Basic Version)**

The current version includes the login UI, responsive styling, JavaScript form handling, input validation, and Remember Me functionality.

## Planned Improvements

- Show/Hide Password functionality
- Inline validation messages instead of browser alerts
- Real-time password strength validation
- Registration page
- Forgot Password page
- Backend authentication API
- Secure password handling
- PostgreSQL database integration
- User registration and login authentication

## Learning Objective

The goal of this project is to gain practical experience in frontend development by building an authentication interface without relying on a frontend framework.

The project demonstrates the connection between **HTML structure, CSS styling, JavaScript DOM manipulation, event handling, client-side validation, and browser storage**.

> Note: This version performs client-side validation only. It does not provide real user authentication because backend and database integration have not yet been implemented.
