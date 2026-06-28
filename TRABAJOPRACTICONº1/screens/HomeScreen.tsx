import { SafeAreaView, StyleSheet, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>TRABAJO PRACTICO Nº 1</Text>
      <Text style={styles.subtitulo}>ALUMNO: NAHUEL GAUNA</Text>
      <Text style={styles.dato}>MATERIA: DESARROLLO DE APLICACIONES MOVILES, PROFESOR: AGUSTIN BAPTISTA</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040c13',
    paddingHorizontal: 18,
    paddingTop: 8,
  },
  titulo: {
    color: '#f0f4f8',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 8,
  },
  subtitulo: {
    color: '#bcccdc',
    marginTop: 4,
    fontSize: 14,
  },
  dato: {
    color: '#9fb3c8',
    marginTop: 8,
    fontSize: 14,
  },
});
