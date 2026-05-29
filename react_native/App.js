import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import axios from 'axios';

const API_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const BASE_URL = `http://${API_HOST}:3000`;

export default function App() {
  const [activeScreen, setActiveScreen] = useState('users');
  const [listData, setListData] = useState([]);
  const [singleUser, setSingleUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState('1');

  const fetchList = async (endpoint) => {
    setError('');
    setSingleUser(null);
    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}${endpoint}`);
      setListData(response.data);
    } catch (error) {
      setError('Nao foi possivel carregar os dados.');
      setListData([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchSingleUser = async () => {
    setError('');
    setListData([]);
    setSingleUser(null);
    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}/users/${userId}`);
      setSingleUser(response.data);
    } catch (error) {
      setError('Usuario nao encontrado ou servidor indisponivel.');
    } finally {
      setLoading(false);
    }
  };

  const fetchTasksByUser = async () => {
    setError('');
    setSingleUser(null);
    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}/users/${userId}/tasks`);
      setListData(response.data);
    } catch (error) {
      setError('Nao foi possivel carregar as tarefas do usuario.');
      setListData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeScreen === 'users') fetchList('/users');
    if (activeScreen === 'tasks') fetchList('/tasks');
    if (activeScreen === 'devs') fetchList('/devs');
    if (activeScreen === 'user') {
      setListData([]);
      setSingleUser(null);
      setError('');
    }
    if (activeScreen === 'userTasks') {
      setListData([]);
      setSingleUser(null);
      setError('');
    }
  }, [activeScreen]);

  const renderItem = ({ item }) => {
    if (activeScreen === 'users') {
      return (
        <View style={styles.card}>
          <Text style={styles.name}>{item.nome}</Text>
          <Text style={styles.details}>ID: {item.id}</Text>
          <Text style={styles.details}>Email: {item.email}</Text>
        </View>
      );
    }

    if (activeScreen === 'tasks' || activeScreen === 'userTasks') {
      return (
        <View style={styles.card}>
          <Text style={styles.name}>{item.titulo}</Text>
          <Text style={styles.details}>Tarefa ID: {item.id}</Text>
          <Text style={styles.details}>Usuario ID: {item.userId}</Text>
          <Text style={styles.details}>Status: {item.concluida ? 'Concluida' : 'Pendente'}</Text>
        </View>
      );
    }

    return (
      <View style={styles.card}>
        <Text style={styles.name}>{item.nome}</Text>
        <Text style={styles.details}>ID: {item.id}</Text>
        <Text style={styles.details}>Stack: {item.stack}</Text>
        <Text style={styles.details}>Nivel: {item.senioridade}</Text>
      </View>
    );
  };

  const listKey = (item) => item.id.toString();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Axios + React Native</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
        <TouchableOpacity style={styles.tab} onPress={() => setActiveScreen('users')}>
          <Text style={styles.tabText}>Usuarios</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab} onPress={() => setActiveScreen('user')}>
          <Text style={styles.tabText}>Usuario especifico</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab} onPress={() => setActiveScreen('tasks')}>
          <Text style={styles.tabText}>Tarefas</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab} onPress={() => setActiveScreen('userTasks')}>
          <Text style={styles.tabText}>Tarefas por usuario</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab} onPress={() => setActiveScreen('devs')}>
          <Text style={styles.tabText}>DEVs</Text>
        </TouchableOpacity>
      </ScrollView>

      {(activeScreen === 'user' || activeScreen === 'userTasks') && (
        <View style={styles.searchBox}>
          <TextInput
            style={styles.input}
            value={userId}
            onChangeText={setUserId}
            keyboardType="number-pad"
            placeholder="Informe o ID do usuario"
          />
          <TouchableOpacity
            style={styles.searchButton}
            onPress={activeScreen === 'user' ? fetchSingleUser : fetchTasksByUser}
          >
            <Text style={styles.searchButtonText}>Buscar</Text>
          </TouchableOpacity>
        </View>
      )}

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1f4f99" />
        </View>
      )}

      {!loading && !!error && <Text style={styles.error}>{error}</Text>}

      {!loading && activeScreen === 'user' && singleUser && (
        <View style={styles.card}>
          <Text style={styles.name}>{singleUser.nome}</Text>
          <Text style={styles.details}>ID: {singleUser.id}</Text>
          <Text style={styles.details}>Email: {singleUser.email}</Text>
        </View>
      )}

      {!loading && activeScreen !== 'user' && (
        <FlatList
          data={listData}
          keyExtractor={listKey}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum registro para exibir.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f6fb',
    paddingTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    color: '#1c2d4a',
  },
  tabs: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  tab: {
    backgroundColor: '#1f4f99',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,

    justifyContent: 'center',
    alignItems: 'center',
  },
  tabText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  searchBox: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c8d4ea',
    paddingHorizontal: 12,
    height: 42,
  },
  searchButton: {
    backgroundColor: '#1f4f99',
    borderRadius: 8,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  error: {
    textAlign: 'center',
    color: '#b00020',
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 8,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // Sombra para Android
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 4,
  },
  details: {
    fontSize: 14,
    color: '#666',
  },
  empty: {
    marginTop: 20,
    textAlign: 'center',
    color: '#5f6c80',
  },
});