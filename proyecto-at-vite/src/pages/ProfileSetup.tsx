import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  IonTextarea,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonText,
  IonImg,
  IonAlert,
} from '@ionic/react';

const ProfileSetup: React.FC = () => {
  const [age, setAge] = useState('');
  const [location, setLocation] = useState('');
  const [likes, setLikes] = useState('');
  const [dislikes, setDislikes] = useState('');
  const [personality, setPersonality] = useState('');
  const [bio, setBio] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const profile = {
      age,
      location,
      likes,
      dislikes,
      personality,
      bio,
      photo: image,
    };

    localStorage.setItem('userProfile', JSON.stringify(profile));
    setShowSuccess(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Tu perfil</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <div className="contenedor-centrado">
          <IonCard className="ion-margin-top">
            <IonCardHeader>
              <IonCardTitle className="ion-text-center">Contanos sobre vos</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonText color="medium" className="ion-text-center ion-margin-bottom">
                <p style={{ fontSize: '14px' }}>
                  Recordá: <strong>en todo momento podés negarte a cargar la información que no quieras</strong> o dejarla para más tarde. Nada es obligatorio. Cargá solo lo que te sientas cómodo compartiendo.
                </p>
              </IonText>

              <IonItem className="ion-margin-top">
                <IonLabel position="floating">Edad</IonLabel>
                <IonInput type="number" value={age} onIonChange={e => setAge(e.detail.value || '')} />
              </IonItem>

              <IonItem className="ion-margin-top">
                <IonLabel position="floating">Dónde vivís</IonLabel>
                <IonInput value={location} onIonChange={e => setLocation(e.detail.value || '')} />
              </IonItem>

              <IonItem className="ion-margin-top">
                <IonLabel position="floating">Qué te gusta</IonLabel>
                <IonTextarea value={likes} onIonChange={e => setLikes(e.detail.value || '')} rows={3} />
              </IonItem>

              <IonItem className="ion-margin-top">
                <IonLabel position="floating">Qué no te gusta</IonLabel>
                <IonTextarea value={dislikes} onIonChange={e => setDislikes(e.detail.value || '')} rows={3} />
              </IonItem>

              <IonItem className="ion-margin-top">
                <IonLabel position="floating">Tu personalidad</IonLabel>
                <IonInput value={personality} onIonChange={e => setPersonality(e.detail.value || '')} />
              </IonItem>

              <IonItem className="ion-margin-top">
                <IonLabel position="floating">Algo más que quieras contar</IonLabel>
                <IonTextarea value={bio} onIonChange={e => setBio(e.detail.value || '')} rows={5} />
              </IonItem>

              <IonItem className="ion-margin-top">
                <IonLabel>Foto de perfil (opcional)</IonLabel>
                <input type="file" accept="image/*" onChange={handleImage} />
              </IonItem>
              {image && (
                <div className="ion-margin-top ion-text-center">
                  <IonImg src={image} style={{ maxWidth: '200px', borderRadius: '12px' }} />
                </div>
              )}

              <IonButton expand="block" onClick={handleSave} className="ion-margin-top">
                Guardar y continuar
              </IonButton>

              <IonButton fill="clear" expand="block" onClick={() => navigate('/companion-setup')} className="ion-margin-top">
                Saltar y crear compañeros directamente
              </IonButton>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>

      <IonAlert
        isOpen={showSuccess}
        onDidDismiss={() => navigate('/companion-setup')}
        header="Perfil guardado"
        message="Ahora vamos a crear tus compañeros virtuales."
        buttons={['Continuar']}
      />
    </IonPage>
  );
};

export default ProfileSetup;
