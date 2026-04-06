import { useState } from 'react';

export default function Chatbot({ dashboardData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am your SmartCity Assistant. Ask me anything about the data on this screen!' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const askAI = async (userQuestion) => {
    // Read token from import.meta.env.VITE_HF_TOKEN
    // CREATE .env FILE AND ADD THIS: VITE_HF_TOKEN=your_token_here
    const apiKey = import.meta.env.VITE_HF_TOKEN;

    if (!apiKey) {
      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: 'Error: API key is missing. Please add VITE_HF_TOKEN to your .env file.' 
      }]);
      return;
    }

    const contextStr = `
Current Dashboard Data:
- Weather: ${dashboardData.weather ? `${dashboardData.weather.temperature}°C, ${dashboardData.weather.description}` : 'Loading...'}
- Currency: 1 INR = ${dashboardData.currency?.USD} USD, ${dashboardData.currency?.EUR} EUR, ${dashboardData.currency?.GBP} GBP
- Citizen Profile: ${dashboardData.citizen?.fullName}, City: ${dashboardData.citizen?.city}
- City Fact: ${dashboardData.fact}

Strict Instruction: Answer ONLY from the provided dashboard data. If the answer is not available in the data, say that the data currently loaded on the dashboard does not contain that information.
`;

    setIsLoading(true);

    try {
      const prompt = `<s>[INST] ${contextStr}\n\nUser Question: ${userQuestion}\nAnswer: [/INST]`;

      const response = await fetch("https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            return_full_text: false,
            max_new_tokens: 250
          }
        })
      });

      if (!response.ok) {
        throw new Error("Chatbot API failed to respond.");
      }

      const data = await response.json();
      const botReply = data[0]?.generated_text || "No response generated.";

      setMessages(prev => [...prev, { role: 'bot', text: botReply }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "Error connecting to AI: " + error.message + " (Hugging Face model might be loading or token might be invalid)." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg = query;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setQuery('');
    
    askAI(userMsg);
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <span>AI Assistant</span>
            <button onClick={() => setIsOpen(false)} style={{padding: '0 0.5rem'}}>X</button>
          </div>
          
          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`msg ${msg.role === 'user' ? 'msg-user' : 'msg-bot'}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && <div className="msg msg-bot">Typing...</div>}
          </div>

          <form onSubmit={handleSend} className="chatbot-input">
            <input 
              type="text" 
              placeholder="Ask about the dashboard..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading}>Send</button>
          </form>
        </div>
      )}
      
      {!isOpen && (
        <button className="chatbot-toggle" onClick={() => setIsOpen(true)}>
          💬
        </button>
      )}
    </div>
  );
}
