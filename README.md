# AI Movie Recommendation Engine

An intelligent movie recommendation web application powered by Large Language Models (LLMs). This application allows users to discover highly tailored movie recommendations based on their specific prompts, preferred genres, mood, and the desired number of movies.

## 🚀 Features

- **AI-Powered Recommendations:** Utilizes LangChain to interact with advanced LLMs (OpenAI and Google Gemini) to generate personalized, non-obvious movie suggestions.
- **Structured Outputs:** Uses Zod schemas to ensure the AI always returns recommendations in a strict, predictable JSON format, seamlessly integrated into the UI.
- **Customizable Preferences:** Users can fine-tune their suggestions by specifying:
  - Custom prompts (e.g., "Movies about time travel without plot holes")
  - Genre
  - Mood
  - Count of movies
- **Modern Tech Stack:** Built with a decoupled frontend and backend for optimal performance and scalability.

## 🛠️ Tech Stack

### Frontend
- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) & React 19
- **Styling:** Tailwind CSS v4
- **Components:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI) & Lucide Icons
- **Language:** TypeScript

### Backend
- **Server:** Node.js & Express.js
- **AI Integration:** [LangChain](https://js.langchain.com/) (`@langchain/core`, `@langchain/openai`, `@langchain/google`)
- **Validation:** Zod (for structured LLM outputs)
- **Language:** TypeScript (running with `tsx` and `nodemon`)

## 📦 Project Structure

- `/frontend` - Contains the Next.js web application.
- `/backend` - Contains the Express server, LangChain services, and API routes.

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18+)
- npm or yarn
- API Keys for OpenAI or Google Gemini (depending on your preferred LLM provider)

### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file in the backend root and add your API keys:
   ```env
   LLM_PROVIDER=openai # or google
   OPENAI_API_KEY=your_openai_api_key
   # GOOGLE_API_KEY=your_google_api_key
   ```
4. Start the development server: `npm run dev`

### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the Next.js development server: `npm run dev`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application in action.
