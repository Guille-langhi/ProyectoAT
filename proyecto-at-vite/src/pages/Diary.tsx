// src/pages/Diary.tsx
import React, { useState, useEffect, useRef } from 'react';
import { useHistory } from 'react-router-dom';  // ← Cambiado a useHistory (v5)
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonInput,
  IonButton,
  IonIcon,
  IonAvatar,
  IonLabel,
  IonItem,
  IonList,
  IonText,
  IonFab,
  IonFabButton,
  IonBadge,
  IonLoading,
} from '@ionic/react';
import { send, lockClosed } from 'ionicons/icons';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'companion';
  timestamp: Date;
  companionName?: string;
}

interface DiaryEntry {
  id: number;
  date: Date;
  content: string;
  mood?: string;
  companions: string[];
}

const Diary: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const history = useHistory();  // ← useHistory en lugar de useNavigate

  const userName = localStorage.getItem('userName') || 'amigo';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const savedEntries = JSON.parse(localStorage.getItem('diaryEntries') || '[]');
    setEntries(savedEntries);

    const welcomeMsg: Message = {
      id: Date.now(),
      text: `¡Bienvenido a tu diario de vida, ${userName}! 🏠💫
Soy TeX, tu compañero de verdad.
Aquí podés contarme todo lo que vivís, pensás o sentís... sin filtro.
Si querés entrar a tu Espacio Seguro (vault privado), escribí "vault" o tocá el candado rojo.
¿Qué querés compartir hoy? 😊`,
      sender: 'companion',
      timestamp: new Date(),
      companionName: 'TeX',
    };
    setMessages([welcomeMsg]);

    setTimeout(() => inputRef.current?.focus(), 800);
  }, [userName]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    const lower = inputText.toLowerCase().trim();

    if (lower.includes('vault') || lower.includes('espacio seguro') || lower.includes('lugar secreto') ||
        lower.includes('refugio') || lower.includes('privado') || lower.includes('secreto') ||
        lower.includes('llevame al vault') || lower.includes('entrar al vault')) {
      history.push('/vault');  // ← push en lugar de navigate
      setLoading(false);
      return;
    }

    if (lower.includes('ver entradas') || lower.includes('ver diario') || lower.includes('historial')) {
      let responseText = entries.length === 0
        ? 'Todavía no tenés entradas guardadas. ¡Empecemos una nueva!'
        : `Tenés ${entries.length} entradas guardadas. ¿Querés que te resuma la última o alguna en particular?`;

      const companionMsg: Message = {
        id: Date.now() + 1,
        text: responseText,
        sender: 'companion',
        timestamp: new Date(),
        companionName: 'TeX',
      };
      setMessages(prev => [...prev, companionMsg]);
      setLoading(false);
      return;
    }

    // Aquí iría la llamada real a Groq (o tu IA), por ahora simulamos
    setTimeout(() => {
      const companionMsg: Message = {
        id: Date.now() + 1,
        text: 'Entendido... estoy acá para escucharte. ¿Querés contarme más? 😊',
        sender: 'companion',
        timestamp: new Date(),
        companionName: 'TeX',
      };
      setMessages(prev => [...prev, companionMsg]);
      setLoading(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Tu Diario de Vida</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonList style={{ padding: '20px' }}>
          {messages.map(msg => (
            <IonItem key={msg.id} lines="none">
              <IonAvatar slot={msg.sender === 'user' ? 'end' : 'start'}>
                <img
                  src={
                    msg.sender === 'user'
                      ? 'https://i.pravatar.cc/150?u=user'
                      : 'https://i.pravatar.cc/150?u=tex-pet'
                  }
                  alt={msg.sender}
                />
              </IonAvatar>
              <IonLabel className={msg.sender === 'user' ? 'ion-text-end' : ''}>
                <div style={{
                  backgroundColor: msg.sender === 'user' ? '#3880ff' : '#e0f7fa',
                  color: msg.sender === 'user' ? 'white' : 'black',
                  padding: '14px 18px',
                  borderRadius: '20px',
                  display: 'inline-block',
                  maxWidth: '80%',
                  fontSize: '16px',
                  lineHeight: '1.5',
                }}>
                  {msg.text}
                  {msg.companionName && (
                    <IonBadge color="primary" style={{ marginLeft: '8px' }}>
                      {msg.companionName}
                    </IonBadge>
                  )}
                </div>
              </IonLabel>
            </IonItem>
          ))}
          <div ref={messagesEndRef} />
        </IonList>

        {loading && <IonLoading isOpen={loading} message="TeX está pensando..." duration={0} />}

        <div style={{
          padding: '16px 20px',
          background: '#fff',
          borderTop: '1px solid #ddd',
          display: 'flex',
          alignItems: 'center',
          position: 'sticky',
          bottom: 0,
          zIndex: 10,
        }}>
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Contame tu día o escribí 'vault' para el espacio privado..."
            enterKeyHint="send"
            style={{
              flex: 1,
              background: '#f8f9fa',
              borderRadius: '28px',
              padding: '16px 24px',
              fontSize: '18px',
              border: '1px solid #ddd',
              outline: 'none',
              minHeight: '60px',
              lineHeight: '1.6',
            }}
          />
          <IonButton fill="clear" onClick={handleSend} disabled={!inputText.trim() || loading}>
            <IonIcon icon={send} color="primary" slot="icon-only" style={{ fontSize: '32px' }} />
          </IonButton>
        </div>

        <IonFab vertical="bottom" horizontal="end" slot="fixed" style={{ zIndex: 999 }}>
          <IonFabButton routerLink="/vault" color="danger">
            <IonIcon icon={lockClosed} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Diary;
