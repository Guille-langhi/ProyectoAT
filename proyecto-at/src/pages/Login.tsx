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
  IonText,
  IonLoading,
  useIonRouter,
} from '@ionic/react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const router = useIonRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Por favor completa email y contraseña');
      return;
    }

    setLoading(true);

    // Simulación de login exitoso (luego lo cambiamos por Firebase real)
    setTimeout(() => {
      setLoading(false);
      router.push('/onboarding', 'forward', 'replace');
    }, 1500);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Proyecto AT</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding" fullscreen>
        <div style={{ textAlign: 'center', margin: '40px 0' }}>
          <h2>Bienvenido a Proyecto AT</h2>
          <p>Tu compañero virtual único y personal</p>
        </div>

        <form onSubmit={handleLogin}>
        <IonItem className="ion-margin-bottom" lines="full">
            <IonInput
              label="Email"
              labelPlacement="floating"
              type="email"
              value={email}
              onIonInput={(e) => setEmail(e.detail.value || '')}
              placeholder="tu@email.com"
              required
            />
          </IonItem>

          <IonItem lines="full">
            <IonInput
              label="Contraseña"
              labelPlacement="floating"
              type="password"
              value={password}
              onIonInput={(e) => setPassword(e.detail.value || '')}
              placeholder="••••••••••"
              required
            />
          </IonItem>

          {errorMessage && (
            <div className="ion-padding-top ion-text-center">
              <IonText color="danger">
                <small>{errorMessage}</small>
              </IonText>
            </div>
          )}

          <IonButton
            expand="block"
            type="submit"
            className="ion-margin-top"
            disabled={loading}
          >
            Iniciar Sesión
          </IonButton>
        </form>

        <IonButton
          expand="block"
          fill="clear"
          routerLink="/onboarding"
          disabled={loading}
          className="ion-margin-top"
        >
          Crear cuenta nueva
        </IonButton>

        <IonLoading isOpen={loading} message="Iniciando sesión..." />
      </IonContent>
    </IonPage>
  );
};

export default Login;
