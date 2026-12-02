// estilo.js
import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },

  imagem: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 60,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 25,
    textAlign: 'center',
  },

  texto: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
    marginLeft: 4,
  },

  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 16,
    color: '#333',
  },

  botao: {
    width: '100%',
    marginTop: 10,
    marginBottom: 25,
    borderRadius: 10,
    overflow: 'hidden',
  },

  login: {
    fontSize: 15,
    color: '#007AFF',
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default estilos;