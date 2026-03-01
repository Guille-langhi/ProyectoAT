export interface Prenda {
    id: string;
    name: string;
    type: 'camisa' | 'pantalon' | 'calzado' | 'accesorio' | 'otro';
    color?: string;
    imageUrl: string; // base64 o URL
    dateAdded: string;
  }
