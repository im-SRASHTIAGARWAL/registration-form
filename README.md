# Smart Registration Portal

A responsive, accessible, multi-step registration web application built with **HTML, CSS, and Vanilla JavaScript**.

> **Frontend Demo Notice:** This project demonstrates client-side form validation, multi-step UX, and accessibility. It is **not** a production authentication system—passwords are never stored in `localStorage` or transmitted to a backend.

## Features

- **3-Step Registration Flow** with a live progress indicator (*Personal Info* → *Account & Security* → *Profile & Preferences*)
- **Real-Time Validation** for full name, email format, phone number, password rules, confirm-password match, and age bounds
- **Password Strength Indicator** (Weak / Fair / Good / Strong) with **Show/Hide Password** toggles
- **Accessible & Keyboard-Friendly** with semantic labels, `aria-describedby`, `aria-live="polite"` error feedback, and responsive mobile-first design
- **Profile Picture Preview** via `FileReader`
- **Confirmation Summary** storing only non-sensitive demo fields in `localStorage` with a clear-data option

## Technologies Used

- HTML5
- CSS3 (CSS Variables, Grid, Flexbox)
- Vanilla JavaScript (DOM Manipulation, RegExp Validation, `localStorage`, `FileReader`)

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/im-SRASHTIAGARWAL/registration-form.git
   cd registration-form
   ```
2. Open `index.html` directly in your browser (or serve it with any static file server).

## Live Demo

[View Smart Registration Portal](https://im-srashtiagarwal.github.io/registration-form/)

## Known Limitations

- Client-side only: there is no backend API, database persistence, or real user authentication.
