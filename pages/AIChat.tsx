
import React, { useState, useRef, useEffect } from 'react';
import { chatWithMentor, searchPersonalDev } from '../services/gemini';
import { ChatMessage, SearchSource } from '../types';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sources, setSources] = useState<SearchSource[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', parts: [{ text: userMessage }] }]);
    setIsLoading(true);
    setSources([]);

    try {
      // Logic: If user asks for info that might need search, we can use search service.
      // For this demo, we'll try to use search grounding for every complex request to get up to date info.
      const response = await searchPersonalDev(userMessage);
      
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: response.text }] }]);
      setSources(response.sources);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: "Houve um erro na conexão com o mentor. Tente novamente mais tarde." }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col h-[80vh] glass rounded-3xl overflow-hidden shadow-2xl">
        {/* Chat Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-zinc-900/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 gold-bg rounded-full flex items-center justify-center font-black text-black">M</div>
            <div>
              <h2 className="font-black text-xl tracking-tight">MENTOR ALPHA AI</h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Online e Grounded</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-hide">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-3xl">🤖</div>
              <h3 className="text-2xl font-black">Pronto para a Mentoria?</h3>
              <p className="text-gray-500 max-w-sm">Pergunte sobre carreira, mentalidade, relacionamentos ou disciplina. Nossa IA utiliza dados atualizados da web.</p>
            </div>
          )}
          
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-amber-500 text-black font-bold' 
                  : 'bg-zinc-800 text-gray-100 border border-white/5'
              }`}>
                {msg.parts[0].text}
                
                {msg.role === 'model' && sources.length > 0 && i === messages.length - 1 && (
                  <div className="mt-4 pt-4 border-t border-white/10 text-xs">
                    <p className="font-black mb-2 gold-text">FONTES CONSULTADAS:</p>
                    <ul className="space-y-1">
                      {sources.map((s, idx) => (
                        <li key={idx}>
                          <a href={s.uri} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline block truncate">
                            &bull; {s.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-zinc-800 p-4 rounded-2xl border border-white/5 animate-pulse text-gray-500">
                O mentor está processando...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="p-6 border-t border-white/10 bg-zinc-900/50">
          <div className="flex gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Digite sua dúvida aqui..."
              className="flex-grow bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-amber-500"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="px-8 py-4 gold-bg text-black font-black rounded-xl hover:scale-105 transition-transform disabled:opacity-50"
            >
              ENVIAR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
