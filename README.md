# Todo App

A Todo application built with React.  
This app allows users to **add, edit, complete, and delete tasks**.  
Todos are persisted in localStorage so the tasks remain saved even after refreshing the page.  

---

## Features

- **Add Todos**: Quickly create new tasks with a single input.  
- **Edit Todos**: Inline editing with save functionality.
- **Complete Todos**: Mark tasks as completed. Completed todos become read-only and visually distinct.  
- **Delete Todos**: Remove tasks permanently.  
- **Persistent Storage**: Todos are saved in localStorage, so data is retained across page reloads.  
- **Responsive Design**: Works on mobile, tablet, and desktop screens.  
- **Context API State Management**: Global state handling without prop drilling.  
- **Lucide Icons**: Lightweight, modern icons for edit, save, and delete actions.  

---

## Tech Stack

- **React** — Frontend framework for dynamic UI  
- **React Context API** — State management for todos  
- **Tailwind CSS** — Styling and responsive design  
- **Lucide React** — Clean icon set for UI actions  
- **JavaScript (ES6+)** — Core logic  
- **localStorage** — Persistent storage for todos  

---

## Project Structure
```
src/
├── assets/               
├── components/ 
│   ├── TodoForm.jsx
│   └── TodoItem.jsx
├── contexts/ 
│   ├──index.js
│   └──TodoContext.jsx
├── App.jsx
└── main.jsx
```

---

## How It Works

1. **Adding Todos**  
   Users type into the input field and press **Add**. Todos are stored in **Context API state** and saved to **localStorage**.

2. **Editing Todos**  
   Click the **pencil icon** to enable edit mode. Update the text and click **Save**.   
   - Changes are immediately synced to **localStorage**.

3. **Completing Todos**  
   Clicking the checkbox updates the todo’s `completed` status in **Context state** and **localStorage**.  
   - Completed todos get a **line-through**, muted text, and cannot be edited.

4. **Deleting Todos**  
   Click the **trash icon** to remove the todo from the global state and localStorage.

---

## Getting Started

Clone the repository
```bash
git clone https://github.com/taimuraftab/react-todo-app.git



