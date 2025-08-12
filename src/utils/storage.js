import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';

const NOTES_KEY = '@my_diary_notes';

async function saveImagePermanently(uri) {
  try {
    if (!uri || !uri.startsWith('file')) {
      return uri; // se não for imagem local, retorna como está
    }
    const fileName = uri.split('/').pop();
    const newPath = FileSystem.documentDirectory + fileName;

    await FileSystem.copyAsync({
      from: uri,
      to: newPath,
    });

    return newPath;
  } catch (e) {
    console.error('Erro ao salvar imagem permanentemente:', e);
    return uri;
  }
}

export const saveNote = async (note) => {
  try {
    let newNote = { ...note };

    // Se a nota tiver imagem, salva no diretório persistente
    if (note.image) {
      newNote.image = await saveImagePermanently(note.image);
    }

    const existingNotes = await getNotes();
    const allNotes = [...existingNotes, newNote];

    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(allNotes));
    return true;
  } catch (e) {
    console.error('Error saving note:', e);
    return false;
  }
};

export const getNotes = async () => {
  try {
    const notes = await AsyncStorage.getItem(NOTES_KEY);
    return notes ? JSON.parse(notes) : [];
  } catch (e) {
    console.error('Error getting notes:', e);
    return [];
  }
};

export const deleteNote = async (id) => {
  try {
    const existingNotes = await getNotes();
    const filtered = existingNotes.filter(note => note.id !== id);
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(filtered));
    return true;
  } catch (e) {
    console.error('Error deleting note:', e);
    return false;
  }
};
