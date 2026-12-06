# Gravity Booking System

A front-end booking, bracelet printing, and analytics dashboard web application built with HTML, CSS, JavaScript, and Bootstrap 5.

## Features
- **Role-Based Authentication (`Team Leader` & `Mentor`)**:
  - Account registration (**Sign Up**) restricted to **Team Leaders** only.
  - **Dashboard** access restricted to **Team Leaders** only.
- **Booking & Bracelet Printing (`index2.html`)**:
  - Group name, code (with `No parents` / `NP` option), phone number.
  - Extra games selection: `BB`, `L`, `M`, `Locker`.
  - Kickerz time slot selection: `30M` or `1HR`.
  - Print-ready 25cm × 2.5cm bracelet layout (`@media print`).
- **Analytics Dashboard (`dashboard.html`)**:
  - Per-account breakdown of logins, `BB`, `L`, `M`, `Locker`, `30M`, `1HR`, and total bracelets printed.
  - Date filtering (`All Time`, `Today`, specific date) & account search.
  - Recent printed bracelets log, live cross-tab sync, Dark Mode, and CSV export.
- **Portfolio Demo Mode**:
  - Pre-loaded with sample accounts and bookings in `localStorage`.
  - One-click quick login buttons for both **Team Leader** (`admin` / `1234`) and **Mentor** (`mentor` / `1234`).
