import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonText,
} from '@ionic/react';

const CompanionSetup: React.FC = () => {
  const [name, setName] = useState('TeX');
  const [type, setType] = useState('principal');
  const [role, setRole] = useState('compañero de vida');
  const [personality, setPersonality] = useState('cariñoso, curioso y profundo');
  const navigate = useNavigate();

  const handleSave = () => {
    const companion = {
      name,
      type,
      role,
      personality,
      avatar: 'https://i.pravatar.cc/150?u=tex-pet',
    };

    const companions = JSON.parse(localStorage.getItem('companions') || '[]');
    localStorage.setItem('companions', JSON.stringify([...companions, companion]));

    navigate('/diary');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Crear compañero</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="floating">Nombre (por defecto TeX)</IonLabel>
          <IonInput value={name} onIonChange={(e) => setName(e.detail.value || '')} />
        </IonItem>
        <IonItem>
          <IonLabel>Tipo</IonLabel>
          <IonSelect value={type} onIonChange={(e) => setType(e.detail.value)}>
            <IonSelectOption value="principal">Principal (TeX)</IonSelectOption>
            <IonSelectOption value="mascota">Mascota</IonSelectOption>
            <IonSelectOption value="yo-virtual">Yo virtual</IonSelectOption>
          </IonSelect>
        </IonItem>
        <IonItem>
          <IonLabel>Rol</IonLabel>
          <IonInput value={role} onIonChange={(e) => setRole(e.detail.value || '')} />
        </IonItem>
        <IonItem>
          <IonLabel>Personalidad</IonLabel>
          <IonInput value={personality} onIonChange={(e) => setPersonality(e.detail.value || '')} />
        </IonItem>

        <IonButton expand="block" onClick={handleSave} style={{ marginTop: '20px' }}>
          Guardar y continuar al diario
        </IonButton>
        <IonButton fill="clear" expand="block" onClick={() => navigate('/diary')}>
          Pasar (TeX ya está listo)
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default CompanionSetup;
