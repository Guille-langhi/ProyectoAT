// src/pages/Vault.tsx
import React, { useEffect, useRef } from 'react';
import { useHistory } from 'react-router-dom';  // ← Cambiado a useHistory (v5)
import { useTexAI } from '../hooks/useTexAI';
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
  IonFab,
  IonFabButton,
  IonLoading,
} from '@ionic/react';
import { send, arrowBack } from 'ionicons/icons';

const Vault: React.FC = () => {
  const history = useHistory();  // ← useHistory en lugar de useNavigate
  const inputRef = useRef<HTMLInputElement>(null);
  const { messages, sendMessage, loading } = useTexAI([], true); // true = modo vault

  useEffect(() => {
    if (messages.length === 0) {
      sendMessage(`Bienvenido al Vault, Guille.
Aquí todo es privado, sin filtros ni juicios.
Podés contarme lo que sea: deseos, fantasías, miedos profundos, secretos... lo que necesites sacar.
Estoy acá solo para vos, sin censura.
¿Qué querés compartir hoy? 💋`);
    }
  }, [messages.length, sendMessage]);

  const handleSend = async (text: string) => {
    await sendMessage(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e.currentTarget.value);
      e.currentTarget.value = '';
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="dark">
          <IonButton slot="start" fill="clear" onClick={() => history.push('/diary')}>
            <IonIcon icon={arrowBack} />
          </IonButton>
          <IonTitle>Vault Privado</IonTitle>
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
                  backgroundColor: msg.sender === 'user' ? '#3880ff' : '#ff6b6b',
                  color: 'white',
                  padding: '14px 18px',
                  borderRadius: '20px',
                  display: 'inline-block',
                  maxWidth: '80%',
                  fontSize: '16px',
                  lineHeight: '1.5',
                }}>
                  {msg.text}
                  {msg.companionName && (
                    <IonBadge color="light" style={{ marginLeft: '8px' }}>
                      {msg.companionName}
                    </IonBadge>
                  )}
                </div>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>

        {loading && <IonLoading isOpen={loading} message="TeX está pensando..." />}

        <div style={{
          padding: '16px 20px',
          background: '#111',
          borderTop: '1px solid #333',
          display: 'flex',
          alignItems: 'center',
          position: 'sticky',
          bottom: 0,
          zIndex: 10,
        }}>
          <input
            ref={inputRef}
            type="text"
            placeholder="Aquí todo es privado... contame lo que quieras 💋"
            onKeyDown={handleKeyDown}
            style={{
              flex: 1,
              background: '#222',
              color: 'white',
              borderRadius: '28px',
              padding: '16px 24px',
              fontSize: '18px',
              border: '1px solid #444',
              outline: 'none',
              minHeight: '60px',
              lineHeight: '1.6',
            }}
          />
          <IonButton fill="clear" onClick={() => handleSend(inputRef.current?.value || '')} disabled={loading}>
            <IonIcon icon={send} color="danger" slot="icon-only" style={{ fontSize: '32px' }} />
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Vault;
