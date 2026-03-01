import React from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  useIonRouter,
} from '@ionic/react';
import { chatbubbleEllipses } from 'ionicons/icons';

const Home: React.FC = () => {
  const router = useIonRouter();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Home - Proyecto AT</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding ion-text-center">
        <IonCard style={{ maxWidth: '400px', margin: 'auto' }}>
          <IonCardHeader>
            <IonCardTitle>¡Hola de nuevo!</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>Tu compañero está listo para charlar, ayudarte o mostrarte tu guardarropa.</p>

            <IonButton
              expand="block"
              color="secondary"
              size="large"
              className="ion-margin-top"
              onClick={() => router.push('/chat', 'forward', 'replace')}
            >
              <IonIcon slot="start" icon={chatbubbleEllipses} size="large" />
              Hablar con mi compañero
            </IonButton>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;
