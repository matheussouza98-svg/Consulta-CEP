import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator, 
  Keyboard,
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar
} from 'react-native';

export default function App() {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);

  const buscarCep = async () => {
    const cepLimpo = cep.replace(/\D/g, ''); 

    if (cepLimpo.length !== 8) {
      Alert.alert('CEP Inválido', 'O CEP deve conter exatamente 8 números.');
      return;
    }

    setLoading(true);
    setEndereco(null); 

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await response.json();

      if (data.erro) {
        Alert.alert('Não Encontrado', 'Este CEP não existe na base de dados.');
      } else {
        setEndereco(data);
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao consultar o CEP. Verifique sua conexão.');
    } finally {
      setLoading(false);
      Keyboard.dismiss();
    }
  };

  const limpar = () => {
    setCep('');
    setEndereco(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content}>
        
        <Text style={styles.headerTitle}>Consulta CEP</Text>
        
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Digite o CEP (Ex: 60740000)"
            value={cep}
            onChangeText={setCep}
            keyboardType="numeric"
            maxLength={8}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button, styles.btnPrimary]} onPress={buscarCep}>
              <Text style={styles.buttonText}>CONSULTAR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, styles.btnSecondary]} onPress={limpar}>
              <Text style={styles.buttonText}>LIMPAR</Text>
            </TouchableOpacity>
          </View>
        </View>

        {loading && <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />}

        {endereco && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📍 Endereço Encontrado</Text>
            
            <View style={styles.dataRow}>
              <Text style={styles.label}>Logradouro (Rua):</Text>
              <Text style={styles.value}>{endereco.logradouro || 'Não informado'}</Text>
            </View>

            <View style={styles.dataRow}>
              <Text style={styles.label}>Bairro:</Text>
              <Text style={styles.value}>{endereco.bairro || 'Não informado'}</Text>
            </View>

            <View style={styles.dataRow}>
              <Text style={styles.label}>Cidade:</Text>
              <Text style={styles.value}>{endereco.localidade || 'Não informada'}</Text>
            </View>

            <View style={styles.dataRow}>
              <Text style={styles.label}>Estado (UF):</Text>
              <Text style={styles.value}>{endereco.uf}</Text>
            </View>

            <View style={styles.dataRow}>
              <Text style={styles.label}>DDD da Cidade:</Text>
              <Text style={styles.value}>({endereco.ddd})</Text>
            </View>

            <View style={styles.dataRow}>
              <Text style={styles.label}>Região:</Text>
              <Text style={styles.value}>{endereco.regiao}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  content: {
    padding: 25,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginTop: 30,
    marginBottom: 30,
  },
  form: {
    width: '100%',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#FFF',
    height: 55,
    borderRadius: 12,
    paddingHorizontal: 20,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#D1D1D6',
    marginBottom: 15,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    width: '48%',
    elevation: 3,
  },
  btnPrimary: {
    backgroundColor: '#007AFF',
  },
  btnSecondary: {
    backgroundColor: '#8E8E93',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  card: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  dataRow: {
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
    paddingBottom: 5,
  },
  label: {
    fontSize: 11,
    color: '#8E8E93',
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    color: '#1C1C1E',
    marginTop: 2,
  },
});