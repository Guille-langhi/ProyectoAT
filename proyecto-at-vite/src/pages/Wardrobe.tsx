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
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
} from '@ionic/react';
import { add, trash, pencil, shirt, send } from 'ionicons/icons';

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

  // Chat integrado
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
    if (!name.trim()) {
      alert('Nombre obligatorio');
      return;
    }
    if (!image) {
      alert('Foto obligatoria');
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
      `Outfit sugerido por tu compañero:\n` +
      `- ${camisa.name} (${camisa.color || 'sin color'})\n` +
      `- ${pantalon.name} (${pantalon.color || 'sin color'})\n` +
      `- ${calzado.name} (${calzado.color || 'sin color'})\n\n` +
      `¿Te gusta o generamos otro?`
    );
  };

  const filteredPrendas = filterType === 'todos'
    ? prendas
    : prendas.filter(p => p.type === filterType);

  const handleChatSend = () => {
    if (!chatInput.trim()) return;

    const lower = chatInput.toLowerCase().trim();

    let response = 'No entendí bien. Decime qué querés hacer: agregar, quitar, mostrar o sugerir outfit.';

    if (lower.includes('agrega') || lower.includes('añadir') || lower.includes('nueva prenda')) {
      response = '¡Claro! Abriendo el modal para agregar una prenda.';
      openModal();
    } else if (lower.includes('quita') || lower.includes('eliminar') || lower.includes('borrar')) {
      if (prendas.length > 0) {
        deleteItem(prendas[prendas.length - 1].id);
        response = 'Eliminé la última prenda. Si era otra, decime cuál.';
      } else {
        response = 'No hay prendas para eliminar.';
      }
    } else if (lower.includes('muestra') || lower.includes('ver') || lower.includes('filtra')) {
      if (lower.includes('camisa')) {
        setFilterType('camisa');
        response = 'Mostrando solo camisas.';
      } else if (lower.includes('pantalon')) {
        setFilterType('pantalon');
        response = 'Mostrando pantalones.';
      } else if (lower.includes('calzado')) {
        setFilterType('calzado');
        response = 'Mostrando calzado.';
      } else {
        setFilterType('todos');
        response = 'Mostrando todo el guardarropa.';
      }
    } else if (lower.includes('sugerir') || lower.includes('outfit') || lower.includes('vestuario')) {
      suggestOutfit();
      response = 'Sugerí un outfit. ¿Te gusta o querés otro?';
    }

    setChatMessages([...chatMessages, `Tú: ${chatInput}`, `Compañero: ${response}`]);
    setChatInput('');
  };

  const handleChatKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleChatSend();
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Mi Guardarropa</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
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
                ¡Agregá tus prendas o pedíselo a tu compañero!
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
          Sugerir outfit del día
        </IonButton>

        {/* Chat integrado */}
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
              <IonInput
                value={chatInput}
                onIonChange={e => setChatInput(e.detail.value || '')}
                placeholder="Ej: agrega una camisa azul"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleChatSend();
                  }
                }}
                enterkeyhint="send"
                style={{
                  background: '#f0f0f0',
                  borderRadius: '20px',
                  padding: '0 15px',
                  flex: 1,
                  '--padding-start': '15px',
                }}
              />
              <IonButton slot="end" onClick={handleChatSend} disabled={!chatInput.trim()}>
                <IonIcon icon={send} slot="icon-only" />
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
          <IonContent fullscreen className="ion-padding">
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
              {editing ? 'Guardar cambios' : 'Agregar prenda'}
            </IonButton>

            <IonButton expand="block" fill="clear" onClick={() => setShowModal(false)}>
              Cancelar
            </IonButton>
          </IonContent>
        </IonModal>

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
