import React, { useState, useEffect, useRef } from 'react';
import { Button, StyleSheet, Text, View, Image } from 'react-native';
import { CameraView, useCameraPermissions, CameraType } from 'expo-camera';

export default function App() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  // Si aún no se ha solicitado permiso
  if (!permission) {
    return (
      <View style={styles.centered}>
        <Text>Cargando permisos...</Text>
      </View>
    );
  }

  // Si no se concedió permiso
  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Text>Permiso de cámara requerido</Text>
        <Button onPress={requestPermission} title="Conceder permiso" />
      </View>
    );
  }

  // Tomar una foto
  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setPhotoUri(photo?.uri ?? null);
    }
  };

  return (
    <View style={styles.container}>
      {photoUri ? (
        // Vista de Previsualización de Foto
        <View style={styles.preview}>
          <Image source={{ uri: photoUri }} style={styles.image} />
          <Button title="Volver a la cámara" onPress={() => setPhotoUri(null)} />
        </View>
      ) : (
        // Vista de Cámara
        <CameraView
          style={styles.camera}
          facing={facing}
          ref={cameraRef}
        >
          {/* Botón para cambiar cámara */}
          <View style={styles.buttonContainer}>
            <Button
              title="Cambiar cámara"
              onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}
            />
          </View>
          
          {/* Botón para tomar foto */}
          <View style={styles.buttonContainer2}>
            <Button title="Tomar foto" onPress={takePicture} />
          </View>
        </CameraView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  buttonContainer: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  buttonContainer2: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  preview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    flex: 1,
    width: '100%',
  },
});