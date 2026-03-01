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
  useIonRouter,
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
  const router = useIonRouter();

  // Scroll automático al último mensaje
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Mensaje de bienvenida inicial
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

  // Función que genera sugerencia de outfit (el compañero la dice)
  const suggestOutfit = () => {
    if (companionMode === 'mascota') {
      return '¡Yupi! Hoy te sugiero algo re divertido: una remera con estampado de perritos + shorts cómodos + zapatillas de colores. ¡Vas a brillar! 🐶🌈 ¿Te gusta o querés algo más tranqui?';
    } else {
      return 'Te sugiero un look equilibrado y con estilo: camisa blanca slim, pantalón chino gris oscuro y zapatillas minimalistas blancas. Funciona para casi cualquier ocasión. ¿Qué vibe buscás hoy?';
    }
  };

  const getResponse = (userText: string): string => {
    const lower = userText.toLowerCase().trim();

    // Abrir guardarropa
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

      setTimeout(() => {
        router.push('/wardrobe', 'forward', 'replace');
      }, 800);

      return reply;
    }

    // Sugerencia de outfit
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

    // Respuestas básicas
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

    // Fallback con personalidad
    return companionMode === 'mascota'
      ? 'Jajaja, me encanta cómo pensás 🐶✨ Contame más, ¡soy todo oídos!'
      : 'Interesante... Me hace pensar. ¿Qué te genera eso? Estoy acá para acompañarte.';
  };

  // Función para enviar mensaje (se llama con Enter o clic)
  const handleSend = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault(); // Evita que la página se recargue (muy importante en <form>)
    }
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);

    const currentInput = inputText;
    setInputText(''); // Limpiar input inmediatamente

    // Simular "pensando" antes de responder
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

    // Forzar foco de nuevo al input
    setTimeout(() => {
      inputRef.current?.setFocus();
    }, 100);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Chat con tu {companionMode === 'mascota' ? 'mascota' : 'yo virtual'}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonList lines="none">
          {messages.map(msg => (
            <IonItem key={msg.id} style={{ '--background': 'transparent' }}>
              <IonAvatar slot={msg.sender === 'user' ? 'end' : 'start'}>
                <img
                  src={
                    msg.sender === 'user'
                      ? 'https://i.pravatar.cc/150?u=user'
                      : companionMode === 'mascota'
                        ? 'https://i.pravatar.cc/150?u=pet'
                        : 'https://i.pravatar.cc/150?u=future'
                  }
                  alt="avatar"
                />
              </IonAvatar>
              <IonLabel className={msg.sender === 'user' ? 'ion-text-end' : ''}>
                <div
                  style={{
                    backgroundColor: msg.sender === 'user' ? '#3880ff' : '#f4f4f4',
                    color: msg.sender === 'user' ? 'white' : 'black',
                    padding: '12px 16px',
                    borderRadius: msg.sender === 'user' ? '18px 18px 0px 18px' : '18px 18px 18px 0px',
                    display: 'inline-block',
                    maxWidth: '85%',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  }}
                >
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

      {/* Cambio clave: <form> + onSubmit + type="submit" */}
      <form
        onSubmit={handleSend}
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
          onIonInput={e => setInputText(e.detail.value || '')}
          enterkeyhint="send"
          style={{
            background: '#f0f0f0',
            borderRadius: '20px',
            padding: '0 15px',
            flex: 1,
            '--padding-start': '15px',
          }}
        />
        {/* Botón con type="submit" para que Enter lo active */}
        <IonButton type="submit" fill="clear" disabled={!inputText.trim()}>
          <IonIcon icon={send} color="primary" slot="icon-only" />
        </IonButton>
      </form>
    </IonPage>
  );
};

export default CompanionChat;
