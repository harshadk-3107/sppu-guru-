
import React from 'react';
import type { ChatMessage } from '../types';
import { EXAMPLE_PROMPTS } from '../constants';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onExamplePromptClick: (prompt: string) => void;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"></div>
    </div>
);

const WelcomeScreen: React.FC<{ onExamplePromptClick: (prompt: string) => void }> = ({ onExamplePromptClick }) => (
    <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome to SPPU Engineering Guru</h2>
        <p className="text-slate-400 mb-8">Your AI assistant for the SPPU Engineering syllabus.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {EXAMPLE_PROMPTS.map((prompt, index) => (
                <button
                    key={index}
                    onClick={() => onExamplePromptClick(prompt)}
                    className="bg-slate-700/50 text-left p-4 rounded-lg hover:bg-slate-700 transition-colors duration-200 border border-slate-600"
                >
                    <p className="text-white font-semibold">{prompt}</p>
                </button>
            ))}
        </div>
    </div>
);

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isLoading, onExamplePromptClick }) => {
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      {messages.length === 0 && !isLoading && <WelcomeScreen onExamplePromptClick={onExamplePromptClick} />}
      {messages.map((msg, index) => (
        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
          <div className={`max-w-2xl p-4 rounded-2xl ${msg.role === 'user' ? 'bg-cyan-600 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'}`}>
            <div className="prose prose-invert max-w-none prose-p:my-2 prose-headings:my-3 whitespace-pre-wrap">
                {msg.content}
            </div>
          </div>
        </div>
      ))}
      {isLoading && (
        <div className="flex justify-start">
            <div className="max-w-2xl p-4 rounded-2xl bg-slate-700 text-slate-200 rounded-bl-none">
                <LoadingSpinner />
            </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatInterface;
