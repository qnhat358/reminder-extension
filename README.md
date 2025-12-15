# 📅 Simple Task Reminders (Chrome Extension)

A lightweight, **Manifest V3** Chrome Extension that helps users schedule one-time or recurring task reminders. This project demonstrates the implementation of the Chrome Alarms, Notifications, and Storage APIs in a clean, beginner-friendly codebase.

## ✨ Features

*   **Schedule Reminders:** Set a title, description, and specific date/time for tasks.
*   **Recurring Tasks:** Options to repeat reminders **Daily** or **Weekly**.
*   **Native Notifications:** Uses `chrome.notifications` to alert users even when the popup is closed.
*   **Persistent Storage:** Saves tasks using `chrome.storage.local` so data survives browser restarts.
*   **Management UI:** View upcoming tasks, toggle them on/off, or delete them via a simple popup interface.

## 🛠️ Technical Stack

*   **Manifest Version:** V3
*   **Core APIs:**
    *   `chrome.alarms` (Scheduling)
    *   `chrome.notifications` (Alerts)
    *   `chrome.storage` (Data persistence)
*   **Frontend:** HTML5, CSS3, Vanilla JavaScript

## 🚀 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/chrome-task-reminder.git
    ```
2.  Open Chrome and navigate to `chrome://extensions`.
3.  Enable **Developer Mode** (toggle in the top right corner).
4.  Click **Load unpacked**.
5.  Select the directory where you cloned this repository.
6.  The extension icon should appear in your browser toolbar!

## 📂 Project Structure

```text
├── manifest.json      # Extension configuration and permissions
├── background.js      # Service worker handling alarms and notifications
├── popup.html         # The main user interface
├── popup.css          # Styling for the interface
├── popup.js           # Logic for adding/removing reminders
└── icons/             # App icons (16, 48, 128px)
