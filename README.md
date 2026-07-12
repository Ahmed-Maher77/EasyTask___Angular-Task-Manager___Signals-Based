# EasyTask: Angular Task Manager (Signals-Based)

A modern, professional single-page application (SPA) for task management, built with Angular 19 and leveraging Signals for robust, reactive state management. EasyTask enables users to organize tasks per user, create and manage tasks via modal dialogs, and track completion with real-time UI updates. The application is architected for maintainability, scalability, and a seamless user experience, following strict unidirectional data flow and a modular component structure—no NgRx or legacy two-way binding required.


---

## 📸 Website Preview

<img src="https://github.com/user-attachments/assets/341c9c08-6434-41ad-a664-3d7a01bb3f67" alt="website preview - Demo - UI Mockup" width="400">


---

## 🔥 Key Features

- **Per-user task boards**: Organize and view tasks by user for clear accountability and focus.
- **Create / complete / manage tasks**: Full CRUD operations for efficient task lifecycle management.
- **Modal-based task creation UI**: Add new tasks through a smooth, accessible modal dialog interface.
- **Reactive state management using Angular Signals**: Enjoy real-time UI updates and predictable state transitions.
- **Computed state derivation for filtering tasks**: Effortlessly filter and display tasks based on dynamic criteria.
- **Clean, modular component architecture**: Designed for maintainability and easy feature extension.
- **Unidirectional data flow**: Ensures predictable state changes and eliminates the need for NgRx or two-way binding.

## Getting Started

1. **Clone the repository:**
   ```sh
   git clone https://github.com/Ahmed-Maher77/EasyTask___Angular-Task-Manager___Signals-Based.git
   cd EasyTask___Angular-Task-Manager___Signals-Based
   ```
2. **Install dependencies:**
   ```sh
   npm install
   ```
3. **Run the development server:**
   ```sh
   npm start
   ```
4. **Open your browser:**
   Navigate to `http://localhost:4200` to use the app.

## Project Structure

- `src/app/components/` — Modular, feature-focused components
- `src/assets/data/` — Dummy data for users and tasks
- `src/app/app.ts` — Application bootstrap and configuration

## Tech Stack

- **Angular 19** (standalone components, Signals)
- **TypeScript**
- **CSS** (custom, no frameworks)
