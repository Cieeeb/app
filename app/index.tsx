import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      {/* Label + Input Fields */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Label 1:</Text>
        <TextInput style={styles.input} placeholder="Enter text..." />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Label 2:</Text>
        <TextInput style={styles.input} placeholder="Enter text..." />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Label 3:</Text>
        <TextInput style={styles.input} placeholder="Enter text..." />
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Button title="Button 1" onPress={() => alert('Button 1 pressed!')} />
        <Button title="Button 2" onPress={() => alert('Button 2 pressed!')} />
      </View>

    </View>
  );
}

// -------------------- Styles --------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    width: '90%',
  },
  label: {
    fontSize: 18,
    marginRight: 10,
    width: 80, // fixed width for alignment
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 30,
    justifyContent: 'space-between',
    width: '70%',
  },
});
