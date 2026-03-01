// src/pages/ForgotPassword.tsx - Fase 3 corregida (sin superposición + botón biometría visual)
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
  IonAlert,
} from '@ionic/react';
import { mailOutline, arrowBackOutline, fingerPrintOutline } from 'ionicons/icons';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [showBiometricAlert, setShowBiometricAlert] = useState(false);

  const history = useHistory();

  const handleRecover = async () => {
    if (!email.trim()) {
      setError('Ingresá tu email');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('📧 Simulando envío de enlace a:', email);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccess(true);
      setShowAlert(true);
    } catch (err) {
      setError('Error al enviar el enlace. Intentá de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricAttempt = () => {
    setShowBiometricAlert(true);
  };

  const goBackToLogin = () => {
    history.push('/login');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Recuperar Contraseña</IonTitle>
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
                Recuperá tu cuenta
              </IonCardTitle>
              <p style={{ textAlign: 'center', color: '#666', margin: 0 }}>
                Te enviaremos un enlace para restablecer tu contraseña
              </p>
            </IonCardHeader>

            <IonCardContent>
              {/* Saludo estático de TeX */}
              <IonText color="medium">
                <p style={{ fontSize: '1.25rem', lineHeight: '1.7', marginBottom: '35px', textAlign: 'center' }}>
                  ¡Tranquilo! Soy TeX ✨<br />
                  Solo ingresá tu email o usá tu huella para recuperar el acceso.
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

              {/* Campo Email - sin superposición */}
              <IonItem className="custom-outline">
                <IonLabel style={{ display: 'block', marginBottom: '8px', fontSize: '1rem', color: '#666' }}>
                  Email registrado
                </IonLabel>
                <IonInput
                  fill="outline"
                  type="email"
                  value={email}
                  onIonChange={e => setEmail(e.detail.value || '')}
                  placeholder="tu@email.com"
                />
              </IonItem>

              {error && (
                <IonText color="danger" style={{ display: 'block', textAlign: 'center', marginBottom: '20px' }}>
                  {error}
                </IonText>
              )}

              <IonButton
                expand="block"
                onClick={handleRecover}
                disabled={loading || success}
                style={{ height: '58px', fontSize: '1.25rem', marginBottom: '20px' }}
              >
                <IonIcon slot="start" icon={mailOutline} />
                Enviar enlace de recuperación
              </IonButton>

              <IonButton
                fill="clear"
                expand="block"
                onClick={goBackToLogin}
                style={{ fontSize: '1.1rem' }}
              >
                <IonIcon slot="start" icon={arrowBackOutline} />
                Volver a Iniciar Sesión
              </IonButton>
            </IonCardContent>
          </IonCard>
        </div>

        <IonLoading isOpen={loading} message="Enviando enlace..." />

        {/* Alerta de éxito */}
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => {
            setShowAlert(false);
            history.push('/login');
          }}
          header="¡Enviado!"
          subHeader="Revisa tu email"
          message="Te enviamos un enlace para restablecer tu contraseña. (simulado)"
          buttons={['Volver a Login']}
        />

        {/* Alerta cuando tocan biometría */}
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

export default ForgotPassword;
