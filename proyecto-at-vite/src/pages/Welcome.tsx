// src/pages/Welcome.tsx - Simple con redirección automática
import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle } from '@ionic/react';

const Welcome = () => {
  const history = useHistory();

  useEffect(() => {
    const timer = setTimeout(() => {
      history.push('/login');
    }, 5000); // 5 segundos

    return () => clearTimeout(timer);
  }, [history]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Proyecto AT</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding" fullscreen>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #3880ff, #1e90ff)',
          color: 'white',
        }}>
          <h1 style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            margin: 0,
            textShadow: '0 4px 20px rgba(0,0,0,0.3)',
          }}>
            Bienvenido a
          </h1>
          <h1 style={{
            fontSize: '5rem',
            fontWeight: '900',
            margin: '10px 0 0 0',
            textShadow: '0 4px 20px rgba(0,0,0,0.3)',
          }}>
            Proyecto AT
          </h1>

          <p style={{ marginTop: '40px', fontSize: '1.5rem', opacity: 0.9 }}>
            Cargando...
          </p>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Welcome;
