import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import Header from '../components/Header';
import { getNotes, deleteNote } from '../utils/storage';
import { Ionicons } from '@expo/vector-icons';

const NoteDetailScreen = ({ navigation, route }) => {
  const [note, setNote] = useState(null);

  useEffect(() => {
    const loadNote = async () => {
      const notes = await getNotes();
      const foundNote = notes.find(n => n.id === route.params.noteId);
      setNote(foundNote);
    };

    loadNote();
  }, [route.params.noteId]);

  const handleDelete = () => {
    Alert.alert(
      "Excluir Anotação",
      "Tem certeza que deseja excluir esta anotação??",
      [
        {
          text: "Cancelar",
          style: 'cancel',
        },
        {
          text: "Excluir",
          onPress: async () => {
            const deleted = await deleteNote(note.id);
            if (deleted) {
              navigation.goBack();
            }
          },
          style: "destructive",
        },
      ],
      { cancelable: false }
    );
  };

  if (!note) {
    return (
      <View style={styles.container}>
        <Header title="Detalhes" navigation={navigation} showBackButton />

        <View style={styles.loadingContainer}>
          <Text>Carregando...</Text>
        </View>

      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header 
        title="Detalhes" 
        navigation={navigation} 
        showBackButton
        rightButton={
          <TouchableOpacity onPress={handleDelete}>
            <Ionicons name="trash" size={24} color="#ffffff" />
          </TouchableOpacity>
        }
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>{note.title}</Text>
        
        <Text style={styles.date}>
          {new Date(note.date).toLocaleDateString()}
        </Text>
        
        {note.image && (
          <Image source={{ uri: note.image }} style={styles.image} />
        )}
        
        <Text style={styles.description}>{note.description}</Text>
      </View>
    </View>
  );
};




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
  },
  date: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 8,
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
});

export default NoteDetailScreen;