import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonAlert,
  IonLoading,
  IonText,
  useIonRouter,
} from '@ionic/react';

const Onboarding: React.FC = () => {
  const [birthDate, setBirthDate] = useState('');
  const [companionMode, setCompanionMode] = useState<'mascota' | 'yoVirtual'>('mascota');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const router = useIonRouter();

  // Calcula la edad real a partir de la fecha
  const calculateAge = (birth: string): number => {
    if (!birth) return 0;
    const today = new Date();
    const birthDateObj = new Date(birth);
    let age = today.getFullYear() - birthDateObj.getFullYear();
    const m = today.getMonth() - birthDateObj.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDateObj.getDate())) {
      age--;
    }
    return age;
  };

  const handleComplete = () => {
    setErrorMessage('');

    if (!birthDate) {
      setErrorMessage('Por favor ingresa tu fecha de nacimiento');
      return;
    }

    const age = calculateAge(birthDate);

    if (age < 12) {
      setErrorMessage('Debes tener al menos 12 años para usar esta app');
      return;
    }

    // Mensaje informativo para adolescentes (12-17)
    if (age < 18) {
      alert('Modo adolescente activado: acceso limitado a contenido sensible. Todo será adaptado y supervisado.');
    }

    setLoading(true);

    // Guardamos datos en localStorage (más adelante usaremos Firebase o Zustand/Redux)
    localStorage.setItem('birthDate', birthDate);
    localStorage.setItem('age', age.toString());
    localStorage.setItem('companionMode', companionMode);

    setTimeout(() => {
      setLoading(false);
      // Navegación limpia con animación forward y replace (limpia historial)
      router.push('/home', 'forward', 'replace');
    }, 1500);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Configuración Inicial</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding" fullscreen>
        <div style={{ textAlign: 'center', margin: '40px 0' }}>
          <h2>Último paso</h2>
          <p>Personalicemos tu experiencia</p>
        </div>

        {/* Fecha de nacimiento */}
        <IonItem>
          <IonLabel position="floating">Fecha de nacimiento</IonLabel>
          <IonInput
            type="date"
            value={birthDate}
            onIonChange={e => setBirthDate(e.detail.value || '')}
          />
        </IonItem>

        {/* Elección de compañero */}
        <IonItem className="ion-margin-top">
          <IonLabel>Elige tu compañero virtual</IonLabel>
          <IonSelect
            value={companionMode}
            onIonChange={e => setCompanionMode(e.detail.value)}
            interface="popover"
          >
            <IonSelectOption value="mascota">Mascota holográfica (amigo fiel)</IonSelectOption>
            <IonSelectOption value="yoVirtual">Yo Virtual (tu versión evolucionada)</IonSelectOption>
          </IonSelect>
        </IonItem>

        {/* Mensaje de error */}
        {errorMessage && (
          <div className="ion-padding-top ion-text-center">
            <IonText color="danger">
              <small>{errorMessage}</small>
            </IonText>
          </div>
        )}

        {/* Botón continuar */}
        <IonButton
          expand="block"
          color="primary"
          className="ion-margin-top"
          onClick={handleComplete}
          disabled={loading}
        >
          Continuar
        </IonButton>

        {/* Loading */}
        <IonLoading isOpen={loading} message="Guardando configuración..." />
      </IonContent>
    </IonPage>
  );
};

export default Onboarding;
