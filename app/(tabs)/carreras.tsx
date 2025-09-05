import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

const areas = ['Todas', 'Administración', 'Educación', 'Técnica', 'Servicios', 'Salud'];

const carreras = [
  // Salud
  { nombre: 'Tecnicatura Superior en Enfermería', duracion: '3 años', modalidad: 'Presencial', area: 'Salud' },
  { nombre: 'Tecnicatura Superior en Odontología', duracion: '3 años', modalidad: 'Presencial', area: 'Salud' },
  { nombre: 'Tecnología en Rehabilitación Física', duracion: '3 años', modalidad: 'Presencial', area: 'Salud' },
  { nombre: 'Tecnología Superior en Entrenamiento Deportivo', duracion: '3 años', modalidad: 'Presencial', area: 'Salud' },

  // Administración
  { nombre: 'Tecnología Superior en Administración de Empresas e Inteligencia de Negocios', duracion: '3 años', modalidad: 'Presencial', area: 'Administración' },
  { nombre: 'Tecnología Superior en Administración', duracion: '3 años', modalidad: 'Presencial', area: 'Administración' },
  { nombre: 'Tecnología Superior en Contabilidad', duracion: '3 años', modalidad: 'Presencial', area: 'Administración' },
  { nombre: 'Tecnología Superior en Gestión del Talento Humano', duracion: '3 años', modalidad: 'Presencial', area: 'Administración' },
  { nombre: 'Tecnología Superior en Marketing', duracion: '3 años', modalidad: 'Presencial', area: 'Administración' },
  { nombre: 'Tecnología Superior en Administración Financiera', duracion: '3 años', modalidad: 'Presencial', area: 'Administración' },
  { nombre: 'Tecnología Superior en Gestión de la Información, Archivos y Bibliotecas', duracion: '3 años', modalidad: 'Presencial', area: 'Administración' },
  { nombre: 'Tecnología Superior en Desarrollo e Innovación Empresarial', duracion: '3 años', modalidad: 'Presencial', area: 'Administración' },

  // Educación
  { nombre: 'Tecnología en Educación Inicial', duracion: '3 años', modalidad: 'Presencial', area: 'Educación' },
  { nombre: 'Tecnología en Asistencia en Educación Inclusiva', duracion: '3 años', modalidad: 'Presencial', area: 'Educación' },
  { nombre: 'Tecnología en Educación Básica', duracion: '3 años', modalidad: 'Presencial', area: 'Educación' },

  // Técnica
  { nombre: 'Tecnología Superior en Inteligencia Artificial', duracion: '3 años', modalidad: 'En línea', area: 'Técnica' },
  { nombre: 'Tecnología Superior en Desarrollo de Software', duracion: '3 años', modalidad: 'Presencial / En línea', area: 'Técnica' },
  { nombre: 'Tecnología Superior en Mecánica Automotriz', duracion: '3 años', modalidad: 'Presencial', area: 'Técnica' },
  { nombre: 'Tecnología Superior en Electricidad', duracion: '3 años', modalidad: 'Híbrida', area: 'Técnica' },

  // Servicios
  { nombre: 'Tecnología Superior en Gastronomía', duracion: '3 años', modalidad: 'Presencial', area: 'Servicios' },
  { nombre: 'Tecnología Superior en Estética Integral', duracion: '3 años', modalidad: 'Presencial', area: 'Servicios' },
  { nombre: 'Tecnología Superior en Seguridad Integral', duracion: '3 años', modalidad: 'Presencial', area: 'Servicios' },
];

export default function CarrerasScreen() {
  const [selectedArea, setSelectedArea] = useState('Todas');

  const filtered = selectedArea === 'Todas'
    ? carreras
    : carreras.filter(c => c.area === selectedArea);

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} style={styles.container}>
      <Text style={styles.title}>Carreras</Text>

      {/* Filtros por área */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {areas.map(area => (
          <Pressable
            key={area}
            style={[styles.filterButton, selectedArea === area && styles.filterActive]}
            onPress={() => setSelectedArea(area)}
          >
            <Text style={[styles.filterText, selectedArea === area && styles.filterTextActive]}>{area}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Lista de carreras */}
      <View style={styles.listContainer}>
        {filtered.map((c, i) => (
          <View key={i} style={styles.carreraCard}>
            <Text style={styles.carreraNombre}>{c.nombre}</Text>
            <Text style={styles.carreraDetalle}>⏱ {c.duracion} • 📍 {c.modalidad}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 32 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#001F54', marginTop: 40, marginBottom: 12 },

  filterContainer: { flexDirection: 'row', marginBottom: 16 },
  filterButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  filterActive: { backgroundColor: '#00509E' },
  filterText: { color: '#333', fontWeight: '600' },
  filterTextActive: { color: '#fff' },

  listContainer: { flex: 1 },
  carreraCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  carreraNombre: { fontSize: 16, fontWeight: '600', color: '#001F54', marginBottom: 4 },
  carreraDetalle: { fontSize: 14, color: '#555' },
});