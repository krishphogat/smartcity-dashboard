# SmartCity AI Citizen Dashboard

A full-stack React + Vite application that serves as a live dashboard for citizens, including a serverless AI assistant constrained to answer based strictly on the current live data shown on the screen.

## Features
1. **Live Weather Data**: Uses Open-Meteo API.
2. **Exchange Rates**: Live currency conversions using open.er-api.com.
3. **Random Citizen Profile**: Uses RandomUser API.
4. **City Fact of the Day**: Random facts via uselessfacts API.
5. **Context-Aware AI Assistant**: A chat interface that only answers using the loaded dashboard data, powered by OpenRouter (Mistral 7B).

## Setup & Run Locally

1. **Clone or Download the project structure**.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Add API Key**:
   Create a new file named `.env` in the root folder (next to package.json) and add your OpenRouter API key:
   ```env
   VITE_OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```
   *(Note: The `Chatbot.jsx` reads `import.meta.env.VITE_OPENROUTER_API_KEY`)*
4. **Start the local server**:
   ```bash
   npm run dev
   ```

## Deploying to Vercel
1. Install the Vercel CLI or create an account on vercel.com.
2. Push your code to a GitHub repository.
3. Import your project in the Vercel dashboard.
4. Essential Step: In the Vercel deployment settings, under "Environment Variables", add `VITE_OPENROUTER_API_KEY` and your actual key.
5. Click **Deploy**.

## Deploying to Netlify
1. Create a GitHub repository and push this code.
2. Go to netlify.com and click **Add new site** -> **Import an existing project**.
3. Select your GitHub repository.
4. Under "Site settings > Environment variables", add:
   - Key: `VITE_OPENROUTER_API_KEY`
   - Value: `your actual OpenRouter API key`
5. The build command is `npm run build` and publish directory is `dist`.
6. Click **Deploy Site**.

## Switching to Hugging Face
If you want to use the Hugging Face inference API instead of OpenRouter:
1. Update `.env` to include `VITE_HF_TOKEN=your_hf_token_here`.
2. Inside `src/components/Chatbot.jsx`, change the authorization header to `Bearer ${import.meta.env.VITE_HF_TOKEN}` and fetch URL to target the Hugging Face Inference API for `mistralai/Mistral-7B-Instruct-v0.3` (https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3).
