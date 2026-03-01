// src/pages/Login.tsx - Versión completa con opción visual de biometría (sin funcionamiento real)
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonCardTitle,
  IonInput,
  IonButton,
  IonIcon,
  IonText,
  IonLoading,
  IonItem,
  IonLabel,
  IonToggle,
  IonAlert,
} from '@ionic/react';
import { eyeOutline, eyeOffOutline, logInOutline, fingerPrintOutline, personAddOutline } from 'ionicons/icons';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [showBiometricAlert, setShowBiometricAlert] = useState(false);

  const history = useHistory();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Email y contraseña son obligatorios');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Simulación de login manual
      await new Promise(resolve => setTimeout(resolve, 1200));

      localStorage.setItem('token', 'token-simulado-' + Date.now());
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', email.split('@')[0] || 'Usuario');

      history.push('/diary');
    } catch (err) {
      setError('Error al iniciar sesión. Intentá de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricAttempt = () => {
    // Solo mostramos el alert (sin funcionalidad real aún)
    setShowBiometricAlert(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Iniciar Sesión</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding" fullscreen>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '85vh',
          padding: '20px 0',
        }}>
          <IonCard style={{ maxWidth: '460px', width: '100%', boxShadow: '0 10px 40px rgba(0,0,0,0.25)' }}>
            <IonCardHeader>
              <IonCardTitle style={{ fontSize: '2.6rem', textAlign: 'center', marginBottom: '8px' }}>
                Bienvenido de vuelta
              </IonCardTitle>
              <p style={{ textAlign: 'center', color: '#666', margin: 0 }}>
                Ingresá para continuar tu aventura con TeX
              </p>
            </IonCardHeader>

            <IonCardContent>
              {/* Saludo estático de TeX */}
              <IonText color="medium">
                <p style={{ fontSize: '1.25rem', lineHeight: '1.7', marginBottom: '35px', textAlign: 'center' }}>
                  ¡Hola de nuevo! Soy TeX ✨<br />
                  Ingresá tus datos o usá tu huella para entrar rápido.
                </p>
              </IonText>

              {/* Botón de biometría visual (sin funcionamiento real) */}
              <IonButton
                expand="block"
                fill="outline"
                color="tertiary"
                onClick={handleBiometricAttempt}
                style={{ marginBottom: '30px' }}
              >
                <IonIcon slot="start" icon={fingerPrintOutline} />
                Ingresar con huella / rostro
              </IonButton>

              {/* Campos de credenciales */}
              <IonItem fill="outline" style={{ marginBottom: '20px' }}>
                <IonLabel position="floating">Email</IonLabel>
                <IonInput
                  type="email"
                  labelPlacement="floating"
                  value={email}
                  onIonChange={e => setEmail(e.detail.value || '')}
                  placeholder="tu@email.com"
                />
              </IonItem>

              <IonItem fill="outline" style={{ marginBottom: '25px' }}>
                <IonLabel position="floating">Contraseña</IonLabel>
                <IonInput
                  type={showPassword ? 'text' : 'password'}
                  labelPlacement="floating"
                  value={password}
                  onIonChange={e => setPassword(e.detail.value || '')}
                  placeholder="••••••••"
                />
                <IonButton slot="end" fill="clear" onClick={() => setShowPassword(!showPassword)}>
                  <IonIcon icon={showPassword ? eyeOffOutline : eyeOutline} />
                </IonButton>
              </IonItem>

              {error && (
                <IonText color="danger" style={{ display: 'block', textAlign: 'center', marginBottom: '15px' }}>
                  {error}
                </IonText>
              )}

              {/* Checkbox + enlace olvidado */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '15px 0 25px' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <IonToggle checked={rememberMe} onIonChange={e => setRememberMe(e.detail.checked)} />
                  <IonLabel style={{ marginLeft: '10px' }}>Recordarme</IonLabel>
                </div>
                <IonButton fill="clear" size="small" routerLink="/forgot-password">
                  Olvidé mi contraseña
                </IonButton>
              </div>

              {/* Botón principal */}
              <IonButton
                expand="block"
                onClick={handleLogin}
                disabled={loading}
                style={{ height: '58px', fontSize: '1.25rem', marginBottom: '20px' }}
              >
                <IonIcon slot="start" icon={logInOutline} />
                Iniciar Sesión
              </IonButton>

              <IonButton
                fill="clear"
                expand="block"
                routerLink="/register"
                style={{ fontSize: '1.1rem' }}
              >
                ¿No tenés cuenta? Crear una nueva
              </IonButton>
            </IonCardContent>
          </IonCard>
        </div>

        <IonLoading isOpen={loading} message="Iniciando sesión..." />

        {/* Alert cuando tocan el botón de biometría */}
        <IonAlert
          isOpen={showBiometricAlert}
          onDidDismiss={() => setShowBiometricAlert(false)}
          header="Próximamente"
          message="El ingreso con huella o rostro estará disponible cuando compilemos la versión nativa (Android/iOS)."
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
};

export default Login;
