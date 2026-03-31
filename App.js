import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator, 
  Keyboard,
  SafeAreaView,
  ScrollView,
  StatusBar
} from 'react-native';

export default function App() {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const buscarCep = async () => {
    const cepLimpo = cep.replace(/\D/g, '');

    if (!cepLimpo) {
      setErro('Digite o CEP.');
      setEndereco(null);
      setSucesso('');
      return;
    }

    if (cepLimpo.length !== 8) {
      setErro('CEP inválido. Digite exatamente 8 números.');
      setEndereco(null);
      setSucesso('');
      return;
    }

    setLoading(true);
    setEndereco(null);
    setErro('');
    setSucesso('');

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await response.json();

      if (data.erro) {
        setErro('CEP não encontrado. Verifique os números digitados.');
        setSucesso('');
      } else {
        setEndereco(data);
        setErro('');
        setSucesso('CEP encontrado com sucesso!');
      }

    } catch (error) {
      setErro('Erro ao buscar o CEP. Verifique sua conexão.');
      setSucesso('');
    } finally {
      setLoading(false);
      Keyboard.dismiss();
    }
  };

  const limpar = () => {
    setCep('');
    setEndereco(null);
    setErro('');
    setSucesso('');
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
            placeholderTextColor="#8E8E93" // ✅ AQUI ESTÁ A MUDANÇA
            value={cep}
            onChangeText={(text) => {
              setCep(text);
              setErro('');
              setSucesso('');
            }}
            keyboardType="numeric"
            maxLength={8}
          />

          {erro !== '' && (
            <Text style={styles.errorText}>
              {erro}
            </Text>
          )}

          {sucesso !== '' && (
            <Text style={styles.successText}>
              {sucesso}
            </Text>
          )}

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
    marginBottom: 10,
  },
  errorText: {
    color: 'red',
    marginBottom: 5,
    fontSize: 14,
  },
  successText: {
    color: 'green',
    marginBottom: 10,
    fontSize: 14,
    fontWeight: 'bold',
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