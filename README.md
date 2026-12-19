# Task Manager App
## About
A modern and responsive task management application built with React, TypeScript, and vanilla CSS. It allows users to efficiently organize and manage their daily tasks through a clean and intuitive interface.

## Live demo
To see live demo click [here](https://task-manager-app-5yui.vercel.app/).

## Preview
![alt text](public/image.png)

## Features
- Create, edit and delete tasks.
- Mark tasks as completed.
- Organize and manage daily tasks.
- Clean and intuitive user interface.
- Responsive design for desktop and mobile devices.
- Custom styling using vanilla CSS.

## Techstack
- React 19 – Building the user interface.
- TypeScript – Type safety and maintainable code.
- Vite – Development environment and build tool.
- Vanilla CSS – Custom styling and responsive layouts.

## Installation
1. Clone the repository:

```bash
git clone https://github.com/albertplatek/task-manager-app.git
```

2. Navigate to the project directory:

```bash
cd task-manager-app
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the application in your browser at the URL provided by Vite (usually `http://localhost:5173`).

## Project Structure
```
.
├── README.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── public
│   └── image.png
├── src
│   ├── App.tsx
│   ├── assets
│   ├── components
│   │   ├── Dashboard.tsx
│   │   ├── TaskForm.tsx
│   │   ├── TaskItem.tsx
│   │   └── TaskList.tsx
│   ├── context
│   │   └── TaskContext.tsx
│   ├── hooks
│   │   └── useTask.ts
│   ├── index.css
│   ├── main.tsx
│   ├── types
│   │   └── task.ts
│   └── utils
│       └── storage.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts

9 directories, 21 files
```