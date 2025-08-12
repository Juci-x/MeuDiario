import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TouchableHighlight } from 'react-native';
import Header from '../components/Header';
import { getNotes } from '../utils/storage';
import { useIsFocused } from '@react-navigation/native';

const HomeScreen = ({ navigation }) => {
  const [notes, setNotes] = useState([]);
  const [lastTap, setLastTap] = useState(null);
  const isFocused = useIsFocused();

  useEffect(() => {
    const loadNotes = async () => {
      const savedNotes = await getNotes();
      setNotes(savedNotes);
    };

    if (isFocused) {loadNotes();}
  }, [isFocused]);

  const handleDoubleTap = (id) => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    
    if (lastTap && (now - lastTap) < DOUBLE_PRESS_DELAY) {
      navigation.navigate("NoteDetail", { noteId: id });
    } else {setLastTap(now);}
  };

  const renderNoteCard = ({ item }) => (
    <TouchableHighlight
      style={styles.card}
      underlayColor="#e0e0e0"
      onPress={() => handleDoubleTap(item.id)}
      activeOpacity={0.6}
    >
      <View>
        {item.image && (
          <Image source={{ uri: item.image }} style={styles.cardImage} />
        )}
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardPreview} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.cardDate}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
      </View>
    </TouchableHighlight>
  );

  return (
    <View style={styles.container}>
      <Header title="Meu Diário" navigation={navigation} />
      <FlatList
        data={notes}
        renderItem={renderNoteCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  listContent: {
    padding: 10,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  cardPreview: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  cardDate: {
    fontSize: 12,
    color: "#999",
  },
  cardImage: {
    width: "100%",
    height: 150,
    borderRadius: 4,
    marginBottom: 10,
  },
});

export default HomeScreen;