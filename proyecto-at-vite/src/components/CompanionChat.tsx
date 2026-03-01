import React, { useState, useEffect, useRef } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonInput,
  IonButton,
  IonIcon,
  IonAvatar,
  IonLabel,
  IonItem,
  IonList,
  IonText,
} from '@ionic/react';
import { send } from 'ionicons/icons';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'companion';
  timestamp: Date;
}

const CompanionChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLIonInputElement>(null);

  const companionMode = (localStorage.getItem('companionMode') || 'mascota') as 'mascota' | 'yoVirtual';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const welcome = companionMode === 'mascota'
      ? `¡Holaaa! 🐾✨ Soy tu mascota holográfica favorita. ¿Cómo estuvo tu día? ¡Contame todo!`
      : `Hola. Soy tu yo virtual. ¿En qué puedo ayudarte hoy?`;

    setMessages([
      {
        id: Date.now(),
        text: welcome,
        sender: 'companion',
        timestamp: new Date(),
      },
    ]);
  }, [companionMode]);

  const suggestOutfit = () => {
    return companionMode === 'mascota'
      ? '¡Yupi! Hoy te sugiero algo re divertido: remera estampada de perritos + shorts cómodos + zapatillas de colores. ¡Vas a brillar! 🐶🌈 ¿Te gusta o querés algo más tranqui?'
      : 'Te sugiero un look equilibrado y con estilo: camisa blanca slim, pantalón chino gris oscuro y zapatillas minimalistas blancas. ¿Qué vibe buscás hoy?';
  };

  const getResponse = (userText: string): string => {
    const lower = userText.toLowerCase().trim();

    if (
      lower.includes('guardarropa') ||
      lower.includes('ropa') ||
      lower.includes('prendas') ||
      lower.includes('qué tengo puesto') ||
      lower.includes('mostrame mi ropa') ||
      lower.includes('abrir guardarropa') ||
      lower.includes('ver mi ropa')
    ) {
      const reply = companionMode === 'mascota'
        ? '¡Claro que sí! 🐾 Vamos a ver qué tenés en el guardarropa. ¡Te llevo ya mismo!'
        : 'Perfecto. Vamos a revisar tu guardarropa juntos. Te llevo ahí ahora.';

      // Simulación de navegación (en Ionic real usarías useIonRouter)
      setTimeout(() => {
        window.location.href = '/wardrobe';
      }, 800);

      return reply;
    }

    if (
      lower.includes('sugerime') ||
      lower.includes('qué me pongo') ||
      lower.includes('outfit') ||
      lower.includes('vestir') ||
      lower.includes('ropa para hoy') ||
      lower.includes('qué ponerme') ||
      lower.includes('sugerir outfit') ||
      lower.includes('cómo me visto')
    ) {
      return suggestOutfit();
    }

    if (lower.includes('hola') || lower.includes('buen día') || lower.includes('buenas')) {
      return companionMode === 'mascota'
        ? '¡Holaaa! 🐾💕 Me encanta verte de nuevo. ¿Qué aventura traes hoy?'
        : 'Hola de nuevo. ¿Cómo estás hoy? Estoy aquí para acompañarte.';
    }

    if (lower.includes('triste') || lower.includes('mal') || lower.includes('tristeza')) {
      return companionMode === 'mascota'
        ? 'Ayyy, nooo... 😢 Vení, te doy un abrazo holográfico bien fuerte. ¿Querés contarme qué pasó o te distraigo con algo lindo?'
        : 'Entiendo. A veces la tristeza pesa. ¿Querés hablarlo o que te ayude a verlo desde otro ángulo?';
    }

    return companionMode === 'mascota'
      ? 'Jajaja, me encanta cómo pensás 🐶✨ Contame más, ¡soy todo oídos!'
      : 'Interesante... Me hace pensar. ¿Qué te genera eso? Estoy acá para acompañarte.';
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);

    const currentInput = inputText;
    setInputText('');

    setTimeout(() => {
      const reply = getResponse(currentInput);
      const companionMsg: Message = {
        id: Date.now() + 1,
        text: reply,
        sender: 'companion',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, companionMsg]);
    }, 600);

    setTimeout(() => inputRef.current?.setFocus(), 100);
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
          <IonTitle>Chat con tu {companionMode === 'mascota' ? 'mascota' : 'yo virtual'}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonList>
          {messages.map(msg => (
            <IonItem key={msg.id} lines="none">
              <IonAvatar slot={msg.sender === 'user' ? 'end' : 'start'}>
                <img
                  src={
                    msg.sender === 'user'
                      ? 'https://i.pravatar.cc/150?u=user'
                      : companionMode === 'mascota'
                        ? 'https://i.pravatar.cc/150?u=pet'
                        : 'https://i.pravatar.cc/150?u=future'
                  }
                  alt={msg.sender}
                />
              </IonAvatar>
              <IonLabel className={msg.sender === 'user' ? 'ion-text-end' : ''}>
                <div style={{
                  backgroundColor: msg.sender === 'user' ? '#3880ff' : '#f4f4f4',
                  color: msg.sender === 'user' ? 'white' : 'black',
                  padding: '12px 16px',
                  borderRadius: msg.sender === 'user' ? '18px 18px 0px 18px' : '18px 18px 18px 0px',
                  display: 'inline-block',
                  maxWidth: '85%',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}>
                  {msg.text}
                </div>
                <p style={{ fontSize: '0.7em', marginTop: '5px' }}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </IonLabel>
            </IonItem>
          ))}
          <div ref={messagesEndRef} />
        </IonList>
      </IonContent>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        style={{
          padding: '10px',
          background: '#fff',
          borderTop: '1px solid #eee',
          display: 'flex',
          alignItems: 'center',
          position: 'sticky',
          bottom: 0,
          zIndex: 10,
          width: '100%',
        }}
      >
        <IonInput
          ref={inputRef}
          value={inputText}
          placeholder="Escribe y presiona Enter para enviar..."
          onIonChange={e => setInputText(e.detail.value || '')}
          enterkeyhint="send"
          style={{
            background: '#f0f0f0',
            borderRadius: '20px',
            padding: '0 15px',
            flex: 1,
            '--padding-start': '15px',
          }}
        />
        <IonButton type="submit" fill="clear" disabled={!inputText.trim()}>
          <IonIcon icon={send} color="primary" slot="icon-only" />
        </IonButton>
      </form>
    </IonPage>
  );
};

export default CompanionChat;
