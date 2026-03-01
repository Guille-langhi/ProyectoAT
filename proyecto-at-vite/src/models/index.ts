export interface Prenda {
  id: string;
  name: string;
  type: 'camisa' | 'pantalon' | 'calzado' | 'accesorio' | 'otro';
  color?: string;
  imageUrl: string;
  dateAdded: string;
}
