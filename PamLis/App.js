import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Image } from 'react-native';

export default function App() {
  const [inputText, setInputText] = useState('Brasil');  // estado do input
  const [inputImg, setInputImg] = useState(require('./assets/brasil.png'));

  const img = () => {
    const texto = inputText.toLowerCase().trim();

    if (texto === 'china') {
      setInputImg(require('./assets/china.png'));
    } else if (texto === 'russia') {
      setInputImg(require('./assets/russia.png'));
    } else if (texto === 'eua') {
      setInputImg(require('./assets/eua.png'));
    } else if (texto === 'brasil') {
      setInputImg(require('./assets/brasil.png'));
    } else if (texto === 'canada') {
      setInputImg(require('./assets/canada.png'));
    } else{
      alert("Esse país está fora de alcance");
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.country}>China</Text>
      <Text style={styles.country}>Russia</Text>
      <Text style={styles.country}>EUA</Text>
      <Text style={styles.country}>Brasil</Text>
      <Text style={styles.country}>Canada</Text>

      <Text style={styles.label}>
        {inputText ? inputText : 'Insira o nome de um País'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite aqui..."
        value={inputText}
        onChangeText={text => setInputText(text)}
      />
      <Button
        title="Insira o país"
        color="blue"
        onPress={img}
      />

      <Image source={inputImg} style={styles.image} resizeMode="contain" />


      


      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  country: {
    fontSize: 18,
    marginVertical: 2,
  },
  label: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#FFF',
    width: '100%',
    padding: 8,
    marginVertical: 10,
    borderRadius: 5,
  },
    image: {
    width: 150,
    height: 100,
    marginVertical: 20,
  },
});