# iOS Style Web Calculator

A high-fidelity, responsive web-based calculator designed to mirror the iOS 18 aesthetic and functionality. This project features a dual-display system, advanced history management with multi-select editing, and a mobile-contained UI.

## ✨ Key Features

- **iOS 18 Interface:** Minimalist dark mode design with circular buttons and the official Apple-inspired color palette.
- **Dual-Display Logic:** \* Once `=` is pressed, the equation moves to a secondary upper display.
  - If a new number is pressed after a calculation, the display clears automatically.
  - If an operator is pressed after a calculation, the result is kept for continued math.
- **Advanced History Panel:**
  - Slide-up history drawer accessible via the clock icon.
  - **Edit Mode:** Select specific calculation records using circular checkboxes.
  - **Dynamic Actions:** The delete button updates to show the count of selected items (e.g., "Delete (3)").
  - **Clear All:** Quickly wipe the entire session history.
- **Mobile-First Design:** Contained within a phone-style wrapper to ensure the UI stays consistent regardless of screen size.

## 🛠️ Tech Stack

- **HTML5:** Semantic structure for the calculator and history sidebar.
- **CSS3:** Custom properties for colors, CSS Grid for button layouts, and absolute positioning for the contained sidebar.
- **JavaScript (ES6):** \* **Event-Driven Logic:** Handles all inputs and math operations.
- **State Management:** Tracks "New Calculation" status and history selection indices using a `Set`.
- **DOM Manipulation:** Dynamically renders history items based on user actions.

## 📂 Project Structure

```text
├── index.html   # Main structure and history sidebar
├── style.css    # Phone wrapper, iOS buttons, and edit-mode animations
└── script.js    # Calculation engine and history selection logic

## ⚙️ How to Run

1.  **Clone or Download** this repository to your local machine.
2.  Navigate to the project folder.
3.  Open `index.html` in any modern web browser (Chrome, Safari, Edge, etc.).
4.  No installation or local server is required!

## 📝 Future Improvements

- Add keyboard support (allow typing numbers via physical keyboard).
- Implement a "History" log to see previous calculations.
- Scientific mode (square roots, exponents, etc.) when the screen is rotated.
```
