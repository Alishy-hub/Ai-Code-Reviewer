# 🤖 AI Code Reviewer

An AI-powered code review application that analyzes JavaScript code, provides intelligent feedback, identifies bugs, suggests improvements, and promotes clean coding practices using Google's Gemini AI.

---

## 🚀 Features

- 📝 Write or paste JavaScript code into an interactive editor
- 🤖 AI-powered code review using Google Gemini
- 💡 Detects code issues and suggests improvements
- 🎨 Syntax highlighting with PrismJS
- ⚡ Fast and responsive React interface
- 🔄 REST API built with Express.js
- 🔒 Environment variable support using dotenv

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- PrismJS
- CSS

### Backend

- Node.js
- Express.js
- Google Gemini API
- dotenv
- CORS

---

## 📁 Project Structure

```
AI-Code-Reviewer/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── BackEnd/
│   ├── src/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Aliishy-hub/Ai-Code-Reviewer.git
```

### 2. Go into the project

```bash
cd Ai-Code-Reviewer
```

---

## 📦 Backend Setup

```bash
cd BackEnd

npm install
```

Create a `.env` file

```env
GOOGLE_GEMINI_KEY=YOUR_API_KEY
```

Start the backend

```bash
npm run dev
```

Backend runs on

```
http://localhost:3000
```

---

## 💻 Frontend Setup

Open another terminal

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## 🔥 How It Works

1. User writes or pastes JavaScript code.
2. React sends the code to the Express backend.
3. Backend forwards the request to the Gemini API.
4. Gemini reviews the code.
5. Suggestions are returned and displayed beautifully in the UI.

---

## 📚 API Endpoint

### Review Code

```
POST /ai/get-review
```

### Request

```json
{
  "code": "function sum(){ return 1+1 }"
}
```

### Response

```json
{
  "review": "Your code works, but you should add spaces around operators for better readability."
}
```

---

## 🎯 Future Improvements

- Authentication
- Review history
- Multiple programming language support
- Dark/Light mode
- Download review as PDF
- Copy reviewed code
- Loading animations
- Docker support
- Deploy backend and frontend

---

## 📈 Learning Outcomes

This project helped me learn:

- React Hooks
- REST APIs
- Express.js
- AI Integration
- Prompt Engineering
- Environment Variables
- API Communication
- State Management
- Syntax Highlighting
- Git & GitHub Workflow

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create your feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Alisha Shaikh**

GitHub: https://github.com/Aliishy-hub

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub!
