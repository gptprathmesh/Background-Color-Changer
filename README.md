# 🎨 Background Color Changer

A simple and interactive **Background Color Changer** built using React.js and Tailwind CSS. This project allows users to dynamically change the background color of the entire webpage with a single click using a collection of colorful buttons.

## ✨ Features

- **One-Click Color Change:** Instantly change the webpage background by clicking a color button.
- **Multiple Color Options:** Choose from 9 different colors:
  - Black
  - Blue
  - Stone
  - Yellow
  - Green
  - Orange
  - Pink
  - Purple
  - White
- **Interactive Buttons:** Hover effects provide visual feedback when interacting with buttons.
- **Responsive Design:** Flexible button layout that adapts to different screen sizes.
- **Minimal UI:** Clean interface with a floating color-selection panel.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| Tailwind CSS | Styling and responsive layout |
| React Hooks | State management |

## 📸 Preview

The application features:
- A full-screen background.
- A floating panel at the bottom of the screen.
- Nine color-selection buttons.
- Smooth background transitions.

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/USERNAME/REPOSITORY.git
```

### 2. Navigate to the Project Directory

```bash
cd REPOSITORY
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually `http://localhost:5173/`.

## 📂 Project Structure

```text
background-color-changer/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## ⚙️ How It Works

1. The application initializes the background color as `olive`.
2. The `useState` hook manages the currently selected color.
3. Each button has an `onClick` event handler.
4. Clicking a button updates the color state using `setColor()`.
5. React re-renders the component with the updated background color.
6. Tailwind CSS and CSS transitions provide interactive styling and smooth visual changes.

## 🧠 React Concepts Used

This project demonstrates fundamental React concepts:

- **useState:** Stores and updates the selected background color.
- **Event Handling:** Uses `onClick` to respond to user interactions.
- **Dynamic Inline Styling:** Uses React's `style` attribute to update the background color dynamically.
- **Component Rendering:** React updates the UI whenever the state changes.

## 🔮 Future Improvements

- Add a custom color picker.
- Support HEX and RGB color codes.
- Add a random color generator.
- Display the currently selected color code.
- Add a copy-to-clipboard button.
- Add a reset/default color option.
- Include gradient background options.

## 👨‍💻 Author

Developed as a React.js learning project to understand state management, event handling, dynamic styling, and interactive UI development.

---

⭐ If you find this project useful, consider giving it a star!