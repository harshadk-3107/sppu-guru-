
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import MessageInput from './components/MessageInput';
import ControlPanel from './components/ControlPanel';
import { getGuruResponse } from './services/geminiService';
import { BRANCHES, YEARS } from './constants';
import type { ChatMessage, UserContext } from './types';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userContext, setUserContext] = useState<UserContext>({
    branch: BRANCHES[0],
    year: YEARS[1],
  });

  const handleSendMessage = useCallback(async (message: string) => {
    if (!message) return;

    const userMessage: ChatMessage = { role: 'user', content: message };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const responseText = await getGuruResponse(message, userContext);
      const modelMessage: ChatMessage = { role: 'model', content: responseText };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        role: 'model',
        content: 'Sorry, I encountered an error. Please try again later.',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [userContext]);

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-slate-100 font-sans">
      <Header />
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="container mx-auto max-w-4xl p-4">
             <ControlPanel userContext={userContext} setUserContext={setUserContext} />
        </div>
        <div className="flex-1 flex flex-col overflow-hidden container mx-auto max-w-4xl">
            <ChatInterface messages={messages} isLoading={isLoading} onExamplePromptClick={handleSendMessage} />
        </div>
        <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </main>
    </div>
  );
};

export default App;
