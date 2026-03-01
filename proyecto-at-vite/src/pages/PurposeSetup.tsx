import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonText,
} from '@ionic/react';

const PurposeSetup: React.FC = () => {
  const [purpose, setPurpose] = useState<string>('');
  const navigate = useNavigate();

  const options = [
    'Diario de vida personal',
    'Aventura virtual / juego de rol',
    'Lugar para contar experiencias y reflexiones',
    'Distracción y compañía diaria',
    'Representación virtual de todo mi mundo',
    'Otro (escribir abajo)',
  ];

  const handleFinish = () => {
    if (!purpose) {
      alert('Elegí para qué vas a usar la app');
      return;
    }
    localStorage.setItem('appPurpose', purpose);
    // Mensaje de bienvenida simulado (luego lo hacemos con los compañeros)
    alert('¡Bienvenido a tu espacio! Tus compañeros ya están listos para acompañarte.');
    navigate('/chat');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>¿Para qué vas a usar esta app?</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonGrid className="ion-text-center ion-padding" style={{ height: '100%' }}>
          <IonRow className="ion-align-items-center" style={{ height: '100%' }}>
            <IonCol size="12" size-md="8" size-lg="6" offsetMd="2" offsetLg="3">
              <IonCard className="ion-margin-top">
                <IonCardHeader>
                  <IonCardTitle className="ion-text-center">Definí el propósito</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <IonItem>
                    <IonLabel>Elige el principal propósito</IonLabel>
                    <IonSelect value={purpose} onIonChange={e => setPurpose(e.detail.value)}>
                      {options.map(opt => (
                        <IonSelectOption key={opt} value={opt}>{opt}</IonSelectOption>
                      ))}
                    </IonSelect>
                  </IonItem>

                  <IonButton expand="block" onClick={handleFinish} className="ion-margin-top">
                    Finalizar y comenzar
                  </IonButton>

                  <IonText color="medium" className="ion-margin-top">
                    <p>Podés cambiarlo cuando quieras desde el perfil.</p>
                  </IonText>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default PurposeSetup;
