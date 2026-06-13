# 🔐 Password Generator

A modern and responsive Password Generator built with **React.js**, **Vite**, and **Tailwind CSS**. This application allows users to generate secure passwords with customizable length, numbers, and special characters. It also provides a one-click copy-to-clipboard feature for convenience.

## 🚀 Features

- Generate strong and random passwords
- Customize password length (6–100 characters)
- Include or exclude numbers
- Include or exclude special characters
- Copy generated password to clipboard
- Responsive and clean UI
- Built using React Hooks

## 🛠️ Technologies Used

- React.js
- Vite
- Tailwind CSS
- JavaScript (ES6+)

## 📂 Project Structure

```bash
src/
│
├── assets/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 📸 Preview

A simple password generator interface with:
- Password display field
- Copy button
- Length slider
- Number toggle
- Special character toggle

## 📖 React Hooks Used

### useState
Manages:
- Password length
- Number inclusion
- Character inclusion
- Generated password

### useCallback
Optimizes:
- Password generation function
- Copy-to-clipboard function

### useEffect
Automatically generates a new password whenever settings change.

### useRef
Provides direct access to the password input field for copying text.

## 🔒 Password Generation Logic

- Starts with uppercase and lowercase alphabets.
- Optionally adds numbers.
- Optionally adds special characters.
- Randomly selects characters based on the chosen length.
- Updates the generated password instantly.

## 🎯 Learning Outcomes

Through this project, I learned:

- React Hooks (useState, useEffect, useCallback, useRef)
- State Management
- Event Handling
- Clipboard API
- Tailwind CSS Styling
- Component Optimization

## 🌐 Live Demo

🔗 Live Website: https://password-generator-02b529.netlify.app/

## 👨‍💻 Connect With Me

### GitHub
🔗 https://github.com/yojana2003?tab=repositories

### LinkedIn
🔗 https://www.linkedin.com/in/yojana-chaudhari-086924397/

