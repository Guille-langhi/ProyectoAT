// src/pages/Register.tsx - Registro conversacional limpio y directo (sin repeticiones ni frases extras)
import React, { useState, useEffect, useRef } from 'react';
import { useHistory } from 'react-router-dom';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
} from '@ionic/react';
import { sendOutline } from 'ionicons/icons';

interface Message {
  id: number;
  text: string;
  sender: 'tex' | 'user';
}

const Register = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [subStep, setSubStep] = useState(0);
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    gender: '',
    location: '',
    relationshipWithTex: '',
    interests: '',
    happinessSources: '',
    worries: '',
    bio: '',
    photoDescription: '',
    pets: [] as { name: string; breed: string; age: string; photoDescription: string }[],
  });

  const history = useHistory();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLIonInputElement>(null);

  useEffect(() => {
    const initialMessages: Message[] = [
      {
        id: 1,
        sender: 'tex',
        text: '¡Hola! Soy TeX ✨\n\nVamos a crear tu cuenta paso a paso.\n\nPrimero: ¿cómo querés que te llame? (nombre o apodo)'
      }
    ];
    setMessages(initialMessages);
    inputRef.current?.setFocus();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: messages.length + 1,
      sender: 'user',
      text: inputText.trim(),
    };

    setMessages(prev => [...prev, userMsg]);
    const response = inputText.trim();
    setInputText('');

    setTimeout(() => {
      let texReply = '';

      if (currentStep === 0) {
        if (response.length < 2) {
          texReply = 'El nombre debe tener al menos 2 caracteres. Probá de nuevo.';
        } else {
          setUserData(prev => ({ ...prev, name: response }));
          texReply = `Anotado: ${response}\n\nSiguiente: ¿cuál es tu email?`;
          setCurrentStep(1);
        }
      } else if (currentStep === 1) {
        if (!response.includes('@') || !response.includes('.')) {
          texReply = 'Email inválido. Debe tener @ y dominio (ej: ejemplo@gmail.com). Probá de nuevo.';
        } else {
          setUserData(prev => ({ ...prev, email: response }));
          texReply = `Anotado: ${response}\n\nSiguiente: elegí una contraseña (mínimo 6 caracteres)`;
          setCurrentStep(2);
        }
      } else if (currentStep === 2) {
        if (response.length < 6) {
          texReply = 'Contraseña muy corta. Mínimo 6 caracteres. Probá de nuevo.';
        } else {
          setUserData(prev => ({ ...prev, password: response }));
          texReply = `Todo listo con los datos básicos.\nCreando cuenta...`;

          setTimeout(() => {
            texReply = `Cuenta creada.\n\n¿Querés registrar tu perfil personal o agregar mascotas?\n\nDecime:\n- "perfil"\n- "mascotas"\n- "nada" / "ninguno" / "más tarde"`;

            setMessages(prev => [...prev, { id: prev.length + 1, sender: 'tex', text: texReply }]);

            localStorage.setItem('token', 'token-registro-simulado-' + Date.now());
            localStorage.setItem('userName', userData.name);
            localStorage.setItem('userEmail', userData.email);

            setCurrentStep(3);
          }, 1500);

          return;
        }
      } else if (currentStep === 3) {
        const respuesta = response.toLowerCase();

        if (respuesta.includes('perfil')) {
          texReply = `Ok, vamos con tu perfil.\n¿Cuántos años tenés? (o rango aproximado)`;
          setCurrentStep(4);
          setSubStep(0);
        } else if (respuesta.includes('mascotas') || respuesta.includes('mascota')) {
          texReply = `Ok, vamos con tus mascotas.\nPrimera mascota: ¿cómo se llama?`;
          setCurrentStep(5);
          setSubStep(0);
        } else {
          texReply = `Ok, lo dejamos para después.\nTe llevo a tu diario.`;
          setTimeout(() => history.push('/diary'), 2000);
        }

        setMessages(prev => [...prev, { id: prev.length + 1, sender: 'tex', text: texReply }]);
      }
      // Flujo perfil (currentStep 4+)
      else if (currentStep === 4) {
        if (subStep === 0) {
          if (!/^\d+$/.test(response) && !response.toLowerCase().includes('año')) {
            texReply = 'Solo números o rango (ej: 30-40). Probá de nuevo.';
          } else {
            setUserData(prev => ({ ...prev, age: response }));
            texReply = `Anotado: ${response} años.\n¿Cuál es tu género o identidad? (o "prefiero no decir")`;
            setSubStep(1);
          }
        } else if (subStep === 1) {
          setUserData(prev => ({ ...prev, gender: response }));
          texReply = `Anotado.\n¿Dónde vivís aproximadamente? (ciudad/país o "prefiero no decir")`;
          setSubStep(2);
        } else if (subStep === 2) {
          setUserData(prev => ({ ...prev, location: response }));
          texReply = `Anotado.\n¿Qué tipo de relación buscás conmigo? (ej: confidente, compañero diario, amigo...)`;
          setSubStep(3);
        } else if (subStep === 3) {
          setUserData(prev => ({ ...prev, relationshipWithTex: response }));
          texReply = `Anotado.\n¿Cuáles son tus 3-5 intereses o hobbies principales?`;
          setSubStep(4);
        } else if (subStep === 4) {
          setUserData(prev => ({ ...prev, interests: response }));
          texReply = `Anotado.\n¿Qué te hace feliz en el día a día?`;
          setSubStep(5);
        } else if (subStep === 5) {
          setUserData(prev => ({ ...prev, happinessSources: response }));
          texReply = `Anotado.\n¿Hay algo que te genere ansiedad o preocupación? (opcional)`;
          setSubStep(6);
        } else if (subStep === 6) {
          setUserData(prev => ({ ...prev, worries: response }));
          texReply = `Anotado.\n¿Querés agregar una bio corta? (una frase que te represente)`;
          setSubStep(7);
        } else if (subStep === 7) {
          setUserData(prev => ({ ...prev, bio: response }));
          texReply = `Anotado.\n¿Querés describir o subir una foto de perfil? (por ahora describila o decime "no")`;
          setSubStep(8);
        } else if (subStep === 8) {
          setUserData(prev => ({ ...prev, photoDescription: response }));
          texReply = `Perfil completo.\n¿Querés registrar tus mascotas? ("sí" o "no")`;
          setCurrentStep(6);
        }

        setMessages(prev => [...prev, { id: prev.length + 1, sender: 'tex', text: texReply }]);
      }
      // Flujo mascotas (currentStep 7+)
      else if (currentStep === 6) {
        const respuesta = response.toLowerCase();

        if (respuesta.includes('si') || respuesta.includes('sí')) {
          texReply = `Ok, vamos con tus mascotas.\nPrimera mascota: ¿cómo se llama?`;
          setCurrentStep(7);
        } else {
          texReply = `Ok, listo.\nTe llevo a tu diario.`;
          setTimeout(() => history.push('/diary'), 2000);
        }

        setMessages(prev => [...prev, { id: prev.length + 1, sender: 'tex', text: texReply }]);
      } else if (currentStep === 7) {
        texReply = `Anotado: ${response}\n¿De qué raza o tipo es?`;
        setMessages(prev => [...prev, { id: prev.length + 1, sender: 'tex', text: texReply }]);
        setTimeout(() => {
          texReply = `¡Todo listo! Tus mascotas están registradas.\nTe llevo a tu diario.`;
          setMessages(prev => [...prev, { id: prev.length + 1, sender: 'tex', text: texReply }]);
          history.push('/diary');
        }, 2000);
      }

      setMessages(prev => [...prev, { id: prev.length + 1, sender: 'tex', text: texReply }]);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLIonInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Crear Cuenta</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding" fullscreen>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}>
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px',
            background: '#f9f9f9',
            borderRadius: '12px',
            marginBottom: '16px',
          }}>
            <IonList lines="none">
              {messages.map(msg => (
                <IonItem key={msg.id} lines="none">
                  <IonLabel className={msg.sender === 'user' ? 'ion-text-end' : ''}>
                    <div style={{
                      backgroundColor: msg.sender === 'user' ? '#3880ff' : '#ff6b6b',
                      color: 'white',
                      padding: '12px 16px',
                      borderRadius: '18px',
                      display: 'inline-block',
                      maxWidth: '85%',
                      fontSize: '16px',
                      lineHeight: '1.5',
                    }}>
                      {msg.text}
                    </div>
                  </IonLabel>
                </IonItem>
              ))}
              <div ref={messagesEndRef} />
            </IonList>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'white',
            borderTop: '1px solid #ddd',
            padding: '12px',
          }}>
            <IonInput
              value={inputText}
              placeholder="Respondeme acá..."
              onIonChange={e => setInputText(e.detail.value || '')}
              onKeyDown={handleKeyDown}
              style={{ flex: 1, marginRight: '12px' }}
            />
            <IonButton fill="clear" onClick={handleSend}>
              <IonIcon icon={sendOutline} color="primary" />
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Register;
