import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Ionicons } from '@expo/vector-icons';
// import MapView, { Marker } from 'react-native-maps'; // activar si instalas react-native-maps

type DetalleScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Detalle'>;
type Props = { navigation: DetalleScreenNavigationProp };

export default function DetalleScreen({ navigation }: Props) {
  const [comment, setComment] = useState('');

  const book = {
    title: 'Manhua ',
    price: '$150',
    rating: 4,
    description: ' manhua coreano . El libro se encuentra en distintos idiomas tanto en español como en ingles, detalles y más información interesante puede visitar nuestra tienda fisica.',
    image: require('../assets/z3.png'), // verifica que exista
    storeLocation: { latitude: 19.2885, longitude: -99.6570 },
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Imagen */}
        <Image source={book.image} style={styles.bookImage} />

        {/* Título */}
        <Text style={styles.title}>{book.title}</Text>

        {/* Precio */}
        <Text style={styles.price}>{book.price}</Text>

        {/* Estrellas */}
        <View style={styles.rating}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Ionicons
              key={i}
              name={i < book.rating ? 'star' : 'star-outline'}
              size={20}
              color="#FFD700"
            />
          ))}
        </View>

        {/* Descripción */}
        <Text style={styles.description}>{book.description}</Text>

        {/* Caja de comentarios */}
        <TextInput
          style={styles.commentBox}
          placeholder="Escribe tu comentario..."
          value={comment}
          onChangeText={setComment}
          multiline
        />
        <TouchableOpacity style={styles.commentButton}>
          <Text style={styles.commentButtonText}>Enviar Comentario</Text>
        </TouchableOpacity>

        {/* Mapa (opcional, activar si instalas react-native-maps) */}
        {/* 
        <Text style={styles.mapTitle}>Ubicación de la tienda</Text>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: book.storeLocation.latitude,
            longitude: book.storeLocation.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker coordinate={book.storeLocation} title="Tienda" description={book.title} />
        </MapView>
        */}
      </ScrollView>

      {/* Barra de navegación inferior */}
      <View style={styles.navBar}>
        <TouchableOpacity
          style={[styles.navButton, { backgroundColor: '#00BFFF' }]}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.navButtonText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navButton, { backgroundColor: '#FF6600' }]}
          onPress={() => navigation.navigate('Catalogo')}
        >
          <Text style={styles.navButtonText}>Catálogo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navButton, { backgroundColor: '#00BFFF' }]}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.navButtonText}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { padding: 15, paddingBottom: 150 },
  bookImage: { width: '100%', height: 250, borderRadius: 15, marginBottom: 15 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#00BFFF', marginBottom: 5, textAlign: 'center' },
  price: { fontSize: 20, color: '#FF6600', marginBottom: 10, textAlign: 'center' },
  rating: { flexDirection: 'row', justifyContent: 'center', marginBottom: 15 },
  description: { fontSize: 16, color: '#333', marginBottom: 15 },
  commentBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 15,
    padding: 10,
    height: 80,
    marginBottom: 10,
  },
  commentButton: {
    backgroundColor: '#00BFFF',
    borderRadius: 25,
    paddingVertical: 10,
    marginBottom: 20,
  },
  commentButtonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
  mapTitle: { fontSize: 18, fontWeight: 'bold', color: '#00BFFF', marginBottom: 10 },
  map: { width: '100%', height: 200, borderRadius: 15, marginBottom: 20 },
  navBar: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  navButton: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
  },
  navButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});
