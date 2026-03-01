// src/hooks/useTexAI.ts
import { useState, useCallback } from 'react';
import { callGroq } from '../utils/groqApi';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'companion';
  timestamp: Date;
  companionName?: string;
}

export const useTexAI = (initialMessages: Message[] = []) => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      // Últimos 10 mensajes para contexto
      const history = messages.slice(-10).map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const aiResponse = await callGroq(text, history);

      const companionMsg: Message = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'companion',
        timestamp: new Date(),
        companionName: 'TeX',
      };

      setMessages(prev => [...prev, companionMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: Date.now() + 1,
        text: 'Ups... no pude responder ahora. ¿Seguimos hablando? 💙',
        sender: 'companion',
        timestamp: new Date(),
        companionName: 'TeX',
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  }, [messages]);

  return { messages, sendMessage, loading };
};
