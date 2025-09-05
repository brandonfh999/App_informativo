import { Colors } from '@/constants/Colors';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const accesos = [
  { texto: ' Sistema Académico', onPress: () => console.log('Sistema Académico') },
  { texto: ' Plataforma PAO', onPress: () => console.log('Plataforma PAO') },
  { texto: ' Matrícula Online', onPress: () => console.log('Matrícula Online') },
  { texto: ' Bienestar', onPress: () => console.log('Bienestar') },
];

const noticias = [
  {
    fecha: '17 Jul 2025',
    titulo: 'Universitario Japón presente en la elección y premiación de la Reina de Calderón 2025',
    texto: 'Con orgullo y compromiso, el Universitario Japón participó en un evento lleno de emoción, tradición y esperanza.',
  },
  {
    fecha: '16 Jul 2025',
    titulo: 'Anuario Institucional "Pumas del Conocimiento"',
    texto: 'Los estudiantes de Marketing lograron hacer realidad un proyecto creativo que deja huella en la institución.',
  },
  {
    fecha: '15 Jul 2025',
    titulo: 'Comprometidos con la educación y el futuro de las juventudes e infancias',
    texto: 'En el Universitario Japón reafirmamos nuestro compromiso con una educación que transforma y abre caminos.',
  },
];

const stats = [
  { numero: '20+', etiqueta: 'Carreras' },
  { numero: '5', etiqueta: 'Áreas de Estudio' },
  { numero: '3', etiqueta: 'Modalidades' },
];

export default function InicioScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Instituto Japón</Text>
        <Text style={styles.siglas}>ISUJ</Text>
        <Text style={styles.welcome}>¡Bienvenido!</Text>
        <Text style={styles.subtitle}>Instituto Superior Universitario Japón</Text>
        <Text style={styles.motto}>“Amor al Conocimiento”</Text>
      </View>

      {/* Accesos Rápidos */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accesos Rápidos</Text>
        <View style={styles.cardGrid}>
          {accesos.map((item, i) => (
            <Pressable key={i} style={styles.card} onPress={item.onPress}>
              <Text style={styles.cardText}>{item.texto}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Noticias */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Noticias Destacadas</Text>
        {noticias.map((n, i) => (
          <View key={i} style={styles.newsCard}>
            <Text style={styles.newsDate}>📅 {n.fecha}</Text>
            <Text style={styles.newsTitle}>{n.titulo}</Text>
            <Text style={styles.newsText}>{n.texto}</Text>
          </View>
        ))}
      </View>

      {/* Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nuestra Institución</Text>
        <View style={styles.statsGrid}>
          {stats.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statNumber}>{s.numero}</Text>
              <Text style={styles.statLabel}>{s.etiqueta}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 32, backgroundColor: Colors.background },

  header: {
    backgroundColor: '#230a52ff',
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  logo: { fontSize: 20, fontWeight: '600', color: '#fff' },
  siglas: { fontSize: 32, fontWeight: 'bold', color: '#7206d6ff', marginVertical: 4 },
  welcome: { fontSize: 22, fontWeight: '600', color: '#fff', marginTop: 8 },
  subtitle: { fontSize: 16, color: '#E8F1FA', textAlign: 'center', marginTop: 4 },
  motto: { fontSize: 14, fontStyle: 'italic', color: '#A9C1D9', marginTop: 6 },

  section: { paddingHorizontal: 16, paddingVertical: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#270054ff', marginBottom: 12 },

  cardGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '48%',
    backgroundColor: '#2c065fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardText: { color: '#fff', fontWeight: '600', textAlign: 'center' },

  newsCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  newsDate: { fontSize: 14, color: '#555', marginBottom: 6 },
  newsTitle: { fontSize: 16, fontWeight: 'bold', color: '#001F54', marginBottom: 4 },
  newsText: { fontSize: 14, color: '#333' },

  statsGrid: { flexDirection: 'row', justifyContent: 'space-around' },
  statCard: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    width: '30%',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statNumber: { fontSize: 20, fontWeight: 'bold', color: '#00509E' },
  statLabel: { fontSize: 14, color: '#333', textAlign: 'center', marginTop: 4 },
});