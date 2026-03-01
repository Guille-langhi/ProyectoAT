import React, { useState, useEffect } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonThumbnail,
  IonButton,
  IonIcon,
  IonModal,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonAlert,
  IonText,
  IonImg,
  IonBackButton,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonFab,
  IonFabButton,
} from '@ionic/react';
import { add, trash, pencil, shirt, send } from 'ionicons/icons';
import { IonButtons } from '@ionic/react';
interface Prenda {
  id: string;
  name: string;
  type: 'camisa' | 'pantalon' | 'calzado' | 'accesorio' | 'otro';
  color?: string;
  imageUrl: string;
  dateAdded: string;
}

const Wardrobe: React.FC = () => {
  const [prendas, setPrendas] = useState<Prenda[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Prenda | null>(null);
  const [name, setName] = useState('');
  const [type, setType] = useState<Prenda['type']>('camisa');
  const [color, setColor] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<string>('todos');
  const [chatMessages, setChatMessages] = useState<string[]>([]);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('wardrobe');
    if (saved) setPrendas(JSON.parse(saved));
  }, []);

  const savePrendas = (list: Prenda[]) => {
    localStorage.setItem('wardrobe', JSON.stringify(list));
    setPrendas(list);
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const openModal = (p?: Prenda) => {
    if (p) {
      setEditing(p);
      setName(p.name);
      setType(p.type);
      setColor(p.color || '');
      setImage(p.imageUrl);
    } else {
      setEditing(null);
      setName('');
      setType('camisa');
      setColor('');
      setImage(null);
    }
    setShowModal(true);
  };

  const saveItem = () => {
    if (!name.trim() || !image) {
      alert('Nombre y foto obligatorios');
      return;
    }

    const item: Prenda = {
      id: editing ? editing.id : Date.now().toString(),
      name: name.trim(),
      type,
      color: color.trim() || undefined,
      imageUrl: image,
      dateAdded: editing ? editing.dateAdded : new Date().toISOString(),
    };

    const updated = editing
      ? prendas.map(p => p.id === editing.id ? item : p)
      : [...prendas, item];

    savePrendas(updated);
    setShowModal(false);
  };

  const deleteItem = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      savePrendas(prendas.filter(p => p.id !== deleteId));
    }
    setDeleteId(null);
  };

  const suggestOutfit = () => {
    if (prendas.length < 2) {
      alert('Necesitás al menos 2 prendas para sugerir un outfit');
      return;
    }

    const camisa = prendas.find(p => p.type === 'camisa') || prendas[0];
    const pantalon = prendas.find(p => p.type === 'pantalon') || prendas[1];
    const calzado = prendas.find(p => p.type === 'calzado') || prendas[2] || prendas[0];

    alert(
      `Outfit sugerido:\n` +
      `- ${camisa.name} (${camisa.color || 'sin color'})\n` +
      `- ${pantalon.name} (${pantalon.color || 'sin color'})\n` +
      `- ${calzado.name} (${calzado.color || 'sin color'})\n\n` +
      `¿Te gusta o generamos otro?`
    );
  };

  const filteredPrendas = filterType === 'todos' ? prendas : prendas.filter(p => p.type === filterType);

  // Lógica del chat integrado en guardarropa
  const handleChatSend = () => {
    if (!chatInput.trim()) return;

    const lowerInput = chatInput.toLowerCase().trim();

    let response = 'No entendí bien. ¿Querés agregar, quitar o mostrar algo específico?';

    if (lowerInput.includes('agrega') || lowerInput.includes('añadir') || lowerInput.includes('nueva prenda')) {
      response = '¡Claro! Abriendo el modal para agregar una prenda.';
      openModal();
    } else if (lowerInput.includes('quita') || lowerInput.includes('eliminar') || lowerInput.includes('borrar')) {
      // Simulación simple: elimina la última prenda (mejorar con ID o nombre)
      if (prendas.length > 0) {
        deleteItem(prendas[prendas.length - 1].id);
        response = 'Prenda eliminada. Si era la equivocada, decime cuál.';
      } else {
        response = 'Tu guardarropa está vacío, no hay nada que eliminar.';
      }
    } else if (lowerInput.includes('muestra') || lowerInput.includes('ver') || lowerInput.includes('filtra')) {
      if (lowerInput.includes('camisa')) {
        setFilterType('camisa');
        response = 'Mostrando camisas.';
      } else if (lowerInput.includes('pantalon')) {
        setFilterType('pantalon');
        response = 'Mostrando pantalones.';
      } else if (lowerInput.includes('calzado')) {
        setFilterType('calzado');
        response = 'Mostrando calzado.';
      } else {
        setFilterType('todos');
        response = 'Mostrando todo el guardarropa.';
      }
    } else if (lowerInput.includes('sugerir') || lowerInput.includes('outfit') || lowerInput.includes('vestuario')) {
      suggestOutfit();
      response = 'Sugerí un outfit. ¿Te gusta?';
    }

    setChatMessages([...chatMessages, `Tú: ${chatInput}`, `Compañero: ${response}`]);
    setChatInput('');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
        <IonButtons slot="start">
  <IonBackButton defaultHref="/chat" />
        </IonButtons>
          <IonTitle>Mi Guardarropa</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel>Filtrar por tipo</IonLabel>
          <IonSelect value={filterType} onIonChange={e => setFilterType(e.detail.value)}>
            <IonSelectOption value="todos">Todos</IonSelectOption>
            <IonSelectOption value="camisa">Camisa</IonSelectOption>
            <IonSelectOption value="pantalon">Pantalón</IonSelectOption>
            <IonSelectOption value="calzado">Calzado</IonSelectOption>
            <IonSelectOption value="accesorio">Accesorio</IonSelectOption>
            <IonSelectOption value="otro">Otro</IonSelectOption>
          </IonSelect>
        </IonItem>

        <IonList className="ion-margin-top">
          {filteredPrendas.length === 0 ? (
            <IonItem lines="none">
              <IonLabel className="ion-text-center">
                {prendas.length === 0 ? 'Tu guardarropa está vacío' : 'No hay prendas de este tipo'}
                <br />
                ¡Agregá tus prendas favoritas!
              </IonLabel>
            </IonItem>
          ) : (
            filteredPrendas.map(p => (
              <IonItem key={p.id}>
                <IonThumbnail slot="start">
                  <img src={p.imageUrl} alt={p.name} />
                </IonThumbnail>
                <IonLabel>
                  <h2>{p.name}</h2>
                  <p>{p.type}{p.color ? ` · ${p.color}` : ''}</p>
                  <small>Agregado: {new Date(p.dateAdded).toLocaleDateString()}</small>
                </IonLabel>
                <IonButton slot="end" fill="clear" color="primary" onClick={() => openModal(p)}>
                  <IonIcon icon={pencil} />
                </IonButton>
                <IonButton slot="end" fill="clear" color="danger" onClick={() => deleteItem(p.id)}>
                  <IonIcon icon={trash} />
                </IonButton>
              </IonItem>
            ))
          )}
        </IonList>

        <IonButton expand="block" color="success" onClick={() => openModal()} className="ion-margin-top">
          <IonIcon slot="start" icon={add} />
          Agregar prenda
        </IonButton>

        <IonButton expand="block" color="tertiary" onClick={suggestOutfit} className="ion-margin-top">
          <IonIcon slot="start" icon={shirt} />
          Sugerir vestuario
        </IonButton>

        {/* Chat integrado en guardarropa */}
        <IonCard className="ion-margin-top">
          <IonCardHeader>
            <IonCardTitle>Preguntale a tu compañero</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonList>
              {chatMessages.map((msg, index) => (
                <IonItem key={index} lines="none">
                  <IonText>{msg}</IonText>
                </IonItem>
              ))}
            </IonList>

            <IonItem lines="none">
              <IonInput value={chatInput} onIonChange={e => setChatInput(e.detail.value || '')} placeholder="Ej: agrega una camisa" />
              <IonButton slot="end" onClick={handleChatSend} disabled={!chatInput.trim()}>
                <IonIcon icon={send} />
              </IonButton>
            </IonItem>
          </IonCardContent>
        </IonCard>

        {/* Modal agregar/editar */}
        <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>{editing ? 'Editar prenda' : 'Agregar prenda'}</IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <IonItem>
              <IonLabel position="floating">Nombre</IonLabel>
              <IonInput value={name} onIonChange={e => setName(e.detail.value || '')} />
            </IonItem>

            <IonItem className="ion-margin-top">
              <IonLabel>Tipo</IonLabel>
              <IonSelect value={type} onIonChange={e => setType(e.detail.value)}>
                <IonSelectOption value="camisa">Camisa</IonSelectOption>
                <IonSelectOption value="pantalon">Pantalón</IonSelectOption>
                <IonSelectOption value="calzado">Calzado</IonSelectOption>
                <IonSelectOption value="accesorio">Accesorio</IonSelectOption>
                <IonSelectOption value="otro">Otro</IonSelectOption>
              </IonSelect>
            </IonItem>

            <IonItem className="ion-margin-top">
              <IonLabel position="floating">Color (opcional)</IonLabel>
              <IonInput value={color} onIonChange={e => setColor(e.detail.value || '')} />
            </IonItem>

            <IonItem className="ion-margin-top">
              <input type="file" accept="image/*" onChange={handleImage} />
            </IonItem>

            {image && (
              <div className="ion-margin-top ion-text-center">
                <IonImg src={image} style={{ maxWidth: '200px', borderRadius: '8px' }} />
              </div>
            )}

            <IonButton expand="block" onClick={saveItem} disabled={!name.trim() || !image} className="ion-margin-top">
              Guardar
            </IonButton>

            <IonButton expand="block" fill="clear" onClick={() => setShowModal(false)}>
              Cancelar
            </IonButton>
          </IonContent>
        </IonModal>

        {/* Alerta eliminar */}
        <IonAlert
          isOpen={!!deleteId}
          onDidDismiss={() => setDeleteId(null)}
          header="¿Eliminar prenda?"
          message="No se puede recuperar"
          buttons={[
            'Cancelar',
            {
              text: 'Eliminar',
              role: 'destructive',
              handler: confirmDelete,
            },
          ]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Wardrobe;
