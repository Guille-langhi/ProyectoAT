import React, { useState } from 'react';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonInput,
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  IonText,
} from '@ionic/react';

const DecisionHelper: React.FC = () => {
  const [dilemma, setDilemma] = useState('');
  const [advice, setAdvice] = useState('');

  const generateAdvice = () => {
    if (!dilemma.trim()) {
      setAdvice('Escribe tu dilema o decisión para ayudarte');
      return;
    }

    // Respuesta simulada simple (más adelante IA real)
    const pros = 'Pros: te da libertad / ahorra tiempo / te hace feliz';
    const cons = 'Contras: cuesta dinero / riesgo emocional / tiempo';
    const consejo = 'Escucha tu intuición. ¿Qué te hace sentir más en paz?';

    setAdvice(`${pros}\n\n${cons}\n\n${consejo}`);
  };

  return (
    <IonCard>
      <IonCardHeader>
        <IonCardTitle>Asistente de Decisiones</IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <IonInput
          placeholder="¿Qué estás decidiendo? (ej: comprar un celular nuevo, ir a una cita...)"
          value={dilemma}
          onIonChange={e => setDilemma(e.detail.value || '')}
        />
        <IonButton expand="block" onClick={generateAdvice} className="ion-margin-top">
          Ayúdame a decidir
        </IonButton>

        {advice && (
          <IonList className="ion-margin-top">
            <IonItem lines="none">
              <IonLabel>
                <IonText>
                  <strong>Consejo:</strong> <br />
                  {advice}
                </IonText>
              </IonLabel>
            </IonItem>
          </IonList>
        )}
      </IonCardContent>
    </IonCard>
  );
};

export default DecisionHelper;
