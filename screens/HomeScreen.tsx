import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
type Props = { navigation: HomeScreenNavigationProp };

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      {/* Encabezado */}
      <Text style={styles.headerText}>
        Bienvenidos
      </Text>

      {/* Imagen principal */}
      <Image
        source={require('../assets/z2.gif')} // Cambia por tu imagen local
        style={styles.mainImage}
      />

      {/* Subtítulo */}
      <Text style={styles.subtitleText}>
        Comparte tu pasión, descubre tu próxima obsesión
      </Text>

      {/* Barra de navegación */}
      <View style={styles.navBar}>
        <TouchableOpacity
          style={[styles.navButton, { backgroundColor: '#00BFFF' }]} // Azul celeste
          onPress={() => navigation.navigate('Catalogo')}
        >
          <Text style={styles.navButtonText}>Catálogo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, { backgroundColor: '#FF6600' }]} // Naranja
          onPress={() => navigation.navigate('Perfil')}
        >
          <Text style={styles.navButtonText}>Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, { backgroundColor: '#00BFFF' }]} // Azul celeste
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.navButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#FF6600', // Encabezado en naranja
    marginBottom: 20,
  },
  mainImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  subtitleText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
    marginBottom: 30,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 30,
  },
  navButton: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: 'center',
  },
  navButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
