
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  function incrementar() {
      setContador(contador + 1)
    }

    function decrementar() {
      setContador(contador - 1)
    }

    function resetar() {
      setContador(contador - contador)
    }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador Digital</Text>
      
      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity style={styles.botaoMenos} onPress={decrementar}>
          <Text style={styles.textoBotao}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoMais} onPress={incrementar}>
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoReset} onPress={resetar}>
          <Text style={styles.textoReset}></Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#a3d2fd',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  numero: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 40,
  },
  linhaDeBotoes: {
    flexDirection: 'row',
    gap: 20, 
  },
  botaoMais: {
    backgroundColor: '#4877f8',
    padding: 20,
    borderRadius: 20,
    minWidth: 80,
    alignItems: 'center',
  },
  botaoMenos: {
    backgroundColor: '#4877f8',
    padding: 20,
    borderRadius: 20,
    minWidth: 80,
    alignItems: 'center',
  },
  textoBotao: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },
  textoReset: {
    backgroundColor: '#4877f8',
    padding: 20,
    borderRadius: 20,
    minWidth: 80,
    height:80,
    alignItems: 'center',
  }

});