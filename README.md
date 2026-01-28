🎓 Edu-RAG Frontend

A React-based chat interface for an Educational Retrieval-Augmented Generation (RAG) system.
This frontend allows users to ask questions and receive AI-generated answers powered by a FastAPI + Qdrant backend.

🚀 Live Demo

🔗 Frontend (Netlify):
https://eduragai.netlify.app

🔗 Backend (Render):
https://edu-rag-backend.onrender.com

📌 Features

💬 Clean chat-style UI for asking questions

🧠 AI-powered answers from an educational knowledge base

🔗 Connected to a RAG backend (FastAPI + Qdrant)

🌐 Fully deployed on Netlify

📱 Responsive and minimal UI

⚠️ Displays error messages when backend is unavailable

🧱 Tech Stack
Frontend

React (Create React App)

JavaScript (ES6)

CSS for styling

Fetch API for backend communication

Backend (connected service)

FastAPI

Qdrant Vector Database

Sentence Transformers / Embeddings

Render (deployment)

🗂️ Project Structure
src/
├── components/
│   ├── ChatInput.js        # Input box & send button
│   ├── ChatWindow.js      # Main chat container
│   ├── MessageBubble.js   # User & AI message bubbles
│   ├── Header.js          # App header
│   ├── Footer.js          # Footer with disclaimer
│   └── Sidebar.js         # New chat / navigation
│
├── App.js                 # Main app component
├── App.css                # App-level styling
├── index.js               # React entry point

🔄 How It Works

User types a question in the chat input

Frontend sends a POST request to:

/query


on the backend

Backend:

Retrieves relevant context from Qdrant

Generates an answer using an AI model

Response is displayed in the chat window

🔗 Backend API Integration
Endpoint Used
POST /query

Example Request
{
  "question": "What is machine learning?",
  "top_k": 5
}

Example Response
{
  "answer": "Machine learning is a subset of artificial intelligence..."
}

⚙️ Environment Configuration

The frontend directly calls the deployed backend URL.

If needed, you can use an environment variable:

REACT_APP_BACKEND_URL=https://edu-rag-backend.onrender.com


And access it in code via:

process.env.REACT_APP_BACKEND_URL

🛠️ Running Locally

Clone the repository:

git clone https://github.com/Dhruvbuge/Edu-Rag-Frontend.git
cd Edu-Rag-Frontend


Install dependencies:

npm install


Start development server:

npm start


Open:

http://localhost:3000

🌍 Deployment

Hosting: Netlify

Build Command: npm run build

Publish Directory: build

Netlify automatically rebuilds and redeploys on every GitHub push.

📸 UI Preview

A simple and intuitive chat interface designed for educational use.

🧠 Use Case

This frontend is designed to work with an Educational RAG system, useful for:

Learning concepts (AI, ML, Data Science, etc.)

Exploring educational documents

AI-powered tutoring interfaces

⚠️ Disclaimer

This application uses AI and may generate incorrect or incomplete answers.
Please verify critical information independently.

👨‍💻 Author

Dhruv Buge
Computer Science (AI & ML) Undergraduate
GitHub: https://github.com/Dhruvbuge

📄 License

This project is for educational and demonstration purposes.