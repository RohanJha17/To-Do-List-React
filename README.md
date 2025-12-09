# iTask — A Simple Todo App (React + Vite + Tailwind)

iTask is a lightweight todo application built with **React**, **Vite**, and **Tailwind CSS**.  
It allows you to add, edit, delete todos, mark them as completed, and toggle the visibility of finished tasks. Todos are persisted in the browser's `localStorage`.

---

## 📸 Screenshots

### 🖥️ App Interface
![App Interface](./public/app-interface.png)


## Features

- Add new todos (minimum 4 characters required for Save button to enable)
- Edit and delete existing todos
- Mark todos as completed (checked todos are shown with a line-through)
- Toggle "Show Finished" to hide or show completed todos
- Persist todos in `localStorage` so they survive page reloads
- Responsive layout using Tailwind CSS

---

## Tech Stack

- React (functional components + hooks)
- Vite (dev server + build)
- Tailwind CSS (styling)
- uuid for generating todo IDs
- react-icons for small UI icons

---

## Project Structure

📦 TO-DO-LIST
┣ 📁 node_modules/
┣ 📁 public/
┃   ┗ 🖼 vite.svg
┣ 📁 src/
┃   ┣ 📁 assets/
┃   ┣ 📁 components/
┃   ┃   ┣ 📄 Navbar.jsx
┃   ┃   ┗ 📄 Footer.jsx      
┃   ┣ 📄 App.css
┃   ┣ 📄 App.jsx             
┃   ┣ 📄 index.css
┃   ┗ 📄 main.jsx
┣ 📄 .gitignore
┣ 📄 eslint.config.js
┣ 📄 index.html
┣ 📄 package-lock.json
┣ 📄 package.json
┣ 📄 postcss.config.js
┣ 📄 README.md
┣ 📄 tailwind.config.js
┗ 📄 vite.config.js


---

## 👨‍💻 Developed By **Rohan Jha**

Made with ❤️ using React, Vite & Tailwind CSS.  
If you like this project, don’t forget to ⭐ star the repository! 