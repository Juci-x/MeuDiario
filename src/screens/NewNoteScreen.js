import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Button, Image } from 'react-native';
import { Camera } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import Header from '../components/Header';
import { saveNote } from '../utils/storage.js';
import { Ionicons } from '@expo/vector-icons';



const NewNoteScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(status === "granted");
    })();
  }, []);

  const takePhoto = async () => {
    if (hasCameraPermission) {
      let result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
      });

      if (!result.cancelled) {setImage(result.uri);}
    }
  };

  const handleSave = async () => {
    if (title.trim() === "") {
      alert("Por favor, insira um título!");
      return;
    }

    const newNote = {
      id: Date.now(),
      title,
      description,
      image,
      date: new Date().toISOString(),
    };

    const saved = await saveNote(newNote);
    if (saved) {
      setTitle("");
      setDescription("");
      setImage(null);
      navigation.navigate("HomeTab");
    } else {
      alert("Erro ao salvar a anotação!");
    }
  };

  return (
    <View style={styles.container}>
      <Header 
        title="Nova Anotação" 
        navigation={navigation} 
        showBackButton={false}
        rightButton={
          <TouchableOpacity onPress={handleSave}>
            <Ionicons name="save" size={24} color="#ffffff" />
          </TouchableOpacity>
        }
      />
      
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Título"
          value={title}
          onChangeText={setTitle}
        />
        
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Descrição"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
        />
        
        <TouchableOpacity style={styles.cameraButton} onPress={takePhoto}>
          <Ionicons name="camera" size={24} color="#ffffff" />
          <Text style={styles.cameraButtonText}>Tirar Foto</Text>
        </TouchableOpacity>
        
        {image && (
          <View style={styles.imagePreviewContainer}>
            <Image source={{ uri: image }} style={styles.imagePreview} />
          </View>
        )}

      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  form: {
    padding: 20,
  },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  descriptionInput: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  cameraButton: {
    backgroundColor: "#aa75f6",
    borderRadius: 8,
    padding: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  cameraButtonText: {
    color: "#ffffffff",
    marginLeft: 10,
    fontSize: 16,
  },
  imagePreviewContainer: {
    alignItems: "center",
    marginBottom: 15,
  },
  imagePreview: {
    width: "100%",
    height: 200,
    borderRadius: 8,
  },
});

export default NewNoteScreen;