import React, { useState } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Image, ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Book } from '../types';
import { Ionicons } from '@expo/vector-icons';

type CatalogoScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Catalogo'>;
type Props = { navigation: CatalogoScreenNavigationProp };

const manhuaData: Book[] = [
  { id: '1', title: 'La villana desea morir', price: '$250', rating: 4, genre: 'Romance',
    description: 'Una historia épica de romance...', image: require('../assets/romance1.png'),
    storeLocation: { latitude: 19.2885, longitude: -99.6570 },
  },
  { id: '2', title: 'Seduciré al duque', price: '$350', rating: 5, genre: 'Romance',
    description: 'Romance y drama en cada página...', image: require('../assets/romance2.jpg'),
    storeLocation: { latitude: 19.2886, longitude: -99.6571 },
  },
  { id: '3', title: 'La emperatriz divorciada', price: '$150', rating: 3, genre: 'Romance',
    description: 'Acción sin límites...', image: require('../assets/romance3.avif'),
    storeLocation: { latitude: 19.2887, longitude: -99.6572 },
  },
  { id: '4', title: 'Electricidad veloz', price: '$150', rating: 4, genre: 'Acción',
    description: 'Acción sin límites...', image: require('../assets/accion1.png'),
    storeLocation: { latitude: 19.2887, longitude: -99.6572 },
  },
  { id: '5', title: 'Lector onmiciente', price: '$150', rating: 4, genre: 'Acción',
    description: 'Acción sin límites...', image: require('../assets/accion2.jpg'),
    storeLocation: { latitude: 19.2887, longitude: -99.6572 },
  },
  { id: '6', title: 'El hijo del conde es una basura', price: '$150', rating: 4, genre: 'Acción',
    description: 'Acción sin límites...', image: require('../assets/accion3.jpg'),
    storeLocation: { latitude: 19.2887, longitude: -99.6572 },
  },
  { id: '7', title: 'Aqui', price: '$150', rating: 4, genre: 'BL',
    description: 'Acción sin límites...', image: require('../assets/bl1.jpeg'),
    storeLocation: { latitude: 19.2887, longitude: -99.6572 },
  },
  { id: '8', title: 'El amor es una ilucion', price: '$150', rating: 4, genre: 'BL',
    description: 'Acción sin límites...', image: require('../assets/bl2.png'),
    storeLocation: { latitude: 19.2887, longitude: -99.6572 },
  },
  { id: '9', title: 'Perdicion', price: '$150', rating: 4, genre: 'Terror',
    description: 'Acción sin límites...', image: require('../assets/terror1.jpeg'),
    storeLocation: { latitude: 19.2887, longitude: -99.6572 },
  },
  { id: '10', title: 'Contrato demoniaco', price: '$150', rating: 4, genre: 'Terror',
    description: 'Acción sin límites...', image: require('../assets/terror2.jpg'),
    storeLocation: { latitude: 19.2887, longitude: -99.6572 },
  },
  { id: '11', title: 'No soy esa clase de talento', price: '$150', rating: 4, genre: 'Terror',
    description: 'Acción sin límites...', image: require('../assets/terror3.jpg'),
    storeLocation: { latitude: 19.2887, longitude: -99.6572 },
  },
];

export default function CatalogoScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');

  const filteredData = manhuaData.filter(
    item => item.title.toLowerCase().includes(search.toLowerCase()) && (filter ? item.genre === filter : true)
  );

  return (
    <View style={styles.container}>
      {/* Barra de búsqueda */}
      <TextInput
        style={styles.searchBar}
        placeholder="Buscar Manhua..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Filtros */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersContainer}>
        {['Romance', 'Terror', 'Acción', 'BL'].map(genre => (
          <TouchableOpacity
            key={genre}
            style={[styles.filterButton, filter === genre ? styles.activeFilter : null]}
            onPress={() => setFilter(filter === genre ? '' : genre)}
          >
            <Text style={[styles.filterText, filter === genre ? { color: '#fff' } : {}]}>{genre}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Lista de manhua */}
      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 120, marginTop: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            <View style={styles.cardInfo}>
              <View style={styles.cardTitleRow}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <TouchableOpacity>
                  <Ionicons name="heart-outline" size={24} color="#FF6600" />
                </TouchableOpacity>
              </View>
              <Text style={styles.cardPrice}>{item.price}</Text>
              <View style={styles.cardRating}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Ionicons key={i} name={i < item.rating ? 'star' : 'star-outline'} size={16} color="#FFD700" />
                ))}
              </View>
              <TouchableOpacity
                style={styles.buyButton}
                onPress={() => navigation.navigate('Detalle', { book: item })}
              >
                <Text style={styles.buyButtonText}>Comprar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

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
          onPress={() => navigation.navigate('Perfil')}
        >
          <Text style={styles.navButtonText}>Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, { backgroundColor: '#00BFFF' }]}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.navButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  searchBar: { height: 55, borderWidth: 1, borderColor: '#ccc', borderRadius: 25, paddingHorizontal: 20, marginBottom: 15, fontSize: 16 },
  filtersContainer: { flexDirection: 'row', marginBottom: 20 },
  filterButton: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, backgroundColor: '#eee', marginRight: 10 },
  activeFilter: { backgroundColor: '#00BFFF' },
  filterText: { color: '#000', fontWeight: 'bold' },
  card: { flexDirection: 'row', backgroundColor: '#f9f9f9', borderRadius: 15, padding: 10, marginBottom: 15, alignItems: 'center' },
  cardImage: { width: 80, height: 120, borderRadius: 10, marginRight: 10 },
  cardInfo: { flex: 1 },
  cardTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 16, fontWeight: 'bold' },
  cardPrice: { fontSize: 14, color: '#00BFFF', marginVertical: 5 },
  cardRating: { flexDirection: 'row', marginBottom: 5 },
  buyButton: { backgroundColor: '#FF6600', borderRadius: 25, paddingVertical: 8, marginTop: 5 },
  buyButtonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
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
