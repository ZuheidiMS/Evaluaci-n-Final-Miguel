// types.ts
export type Book = {
  id: string;
  title: string;
  price: string;
  rating: number;
  genre: string;
  description: string;
  image: any;
  storeLocation: { latitude: number; longitude: number };
};

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  Catalogo: undefined;
  Detalle: { book: Book };
  Perfil: undefined;
  Camara: undefined;
};
