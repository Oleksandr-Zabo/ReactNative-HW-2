import React from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Button } from 'react-native';
import { RadioButton } from 'react-native-paper';

const initialFilms = [
  { id: '1', title: 'Inception', coment: 'A mind-bending thriller about dreams within dreams.' , type: '🎬' },
  { id: '2', title: 'The Matrix', coment: 'A hacker discovers the nature of his reality and his role in the war against its controllers.', type: '🎬' },
  { id: '3', title: 'Friends', coment: 'A group of friends navigate life and love in New York City.', type: '📺' },
  { id: '4', title: 'Breaking Bad', coment: 'A high school chemistry teacher turned methamphetamine producer.', type: '📺' },
];

export default function HomeScreen() {
  const [name, setName] = React.useState('');
  const [coment, setComent] = React.useState('');
  const [type, setType] = React.useState('');
  const [films, setFilms] = React.useState(initialFilms);

  const handleAdd = () => {
    if (name && coment && type) {
      const newItem = { id: (films.length + 1).toString(), title: name, coment, type };
      setFilms(prev => [...prev, newItem]);
      setName('');
      setComent('');
      setType('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Favorite Films and Series</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Title"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Comment"
          value={coment}
          onChangeText={setComent}
          multiline
          numberOfLines={2}
        />

        <Text style={styles.radioLabel}>Select Type:</Text>
        <RadioButton.Group onValueChange={(value: string) => setType(value)} value={type}>
          <RadioButton.Item label="Film 🎬" value="🎬" />
          <RadioButton.Item label="Series 📺" value="📺" />
        </RadioButton.Group>

        <View style={styles.buttonContainer}>
          <Button title="Add" onPress={handleAdd} />
        </View>
      </View>

      <Text style={styles.length}>Number of Films and Series: {films.length}</Text>

      <FlatList
        style={styles.list}
        data={films}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.type} {item.title}</Text>
            <Text style={styles.itemComent}>{item.coment}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
    textAlign: 'center',
  },
  input: {
    width: '50%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  length: {
    fontSize: 16,
    marginVertical: 10,
  },
  form: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  multiline: {
    width: '70%',
    height: 70,
  },
  radioLabel: {
    alignSelf: 'flex-start',
    marginTop: 6,
    marginBottom: 4,
    fontWeight: '600',
  },
  buttonContainer: {
    width: '60%',
    marginTop: 8,
  },
  list: {
    marginTop: 10,
  },
  item: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 5,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemComent: {
    fontSize: 14,
    marginTop: 5,
  },
});


