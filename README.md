# Testpad GitHub Sync

Automatically sync your Testpad coding solutions to a GitHub repository.

## ✨ Features

- Automatically uploads solutions after successful test cases
- Supports Java, C, C++, and Python
- Organizes solutions into language-wise folders
- Updates existing solutions automatically
- Simple popup to configure GitHub credentials
- Uses the GitHub REST API

## 📦 Installation

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer Mode**.
4. Click **Load unpacked**.
5. Select this project folder.

## ⚙️ Setup

1. Create an empty Private GitHub repository.
2. Generate a GitHub Personal Access Token (Classic) with the **repo** permission.
3. Open the extension popup.
4. Enter:
   - GitHub Username
   - Repository Name
   - Personal Access Token
5. Click **Save**.

## 🚀 Usage

1. Open Testpad.
2. Solve a coding problem.
3. Run the test cases successfully.
4. Your solution is automatically uploaded to GitHub.

## 📁 Repository Structure

```
Java/
C/
CPP/
Python/
```

## ⚠️ Note

This is **Version 1.0**.

Currently, solutions are uploaded after successful test case execution. More improvements are planned in future releases.

## 📜 License

MIT License
