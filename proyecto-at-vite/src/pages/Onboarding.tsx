import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCheckbox,
  IonLabel,
  IonList,
  IonItem,
  IonText,
} from '@ionic/react';

const Onboarding: React.FC = () => {
  const [selections, setSelections] = useState<string[]>([]);
  const navigate = useNavigate();

  const options = [
    { id: 'mascota', label: 'Mascota virtual' },
    { id: 'yo', label: 'Yo virtual' },
    { id: 'personaje', label: 'Personaje personalizado' },
  ];

  const toggleSelection = (id: string) => {
    setSelections(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selections.length === 0) {
      alert('Elegí al menos un tipo de compañero');
      return;
    }
    // Guardamos la selección
    localStorage.setItem('companionTypes', JSON.stringify(selections));
    navigate('/companion-setup');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>¿Cómo querés que te acompañemos?</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonCard className="ion-margin-top">
          <IonCardHeader>
            <IonCardTitle>Elige tus compañeros</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonText color="medium">
              <p>Podes elegir uno, dos o los tres. Cada uno te dará un punto de vista diferente.</p>
            </IonText>

            <IonList>
              {options.map(opt => (
                <IonItem key={opt.id} lines="full">
                  <IonCheckbox
                    checked={selections.includes(opt.id)}
                    onIonChange={() => toggleSelection(opt.id)}
                    slot="start"
                  />
                  <IonLabel>{opt.label}</IonLabel>
                </IonItem>
              ))}
            </IonList>

            <IonButton
              expand="block"
              color="primary"
              onClick={handleContinue}
              disabled={selections.length === 0}
              className="ion-margin-top"
            >
              Continuar
            </IonButton>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Onboarding;
