import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

const pasos = [
  { numero: '1', titulo: 'Formulario en línea', descripcion: 'Completa el formulario de admisión disponible en nuestra web.' },
  { numero: '2', titulo: 'Documentación requerida', descripcion: 'Sube tus documentos: título de bachiller, cédula, fotos, etc.' },
  { numero: '3', titulo: 'Pago de inscripción', descripcion: 'Realiza el pago correspondiente al proceso de admisión.' },
  { numero: '4', titulo: 'Confirmación con Admisiones', descripcion: 'Recibirás un correo de confirmación y seguimiento.' },
];

export default function AdmisionesScreen() {
  return (
    <ScrollView style={styles.container}>
      {}
      <Text style={styles.title}>Proceso de Admisiones</Text>

      {/* Línea de tiempo vertical */}
      <View style={styles.timeline}>
        {pasos.map((paso, index) => (
          <View key={index} style={styles.stepContainer}>
            <View style={styles.left}>
              <View style={styles.circle}>
                <Text style={styles.circleText}>{paso.numero}</Text>
              </View>
              {index < pasos.length - 1 && <View style={styles.line} />}
            </View>

            <View style={styles.right}>
              <Text style={styles.stepTitle}>{paso.titulo}</Text>
              <Text style={styles.stepDesc}>{paso.descripcion}</Text>
            </View>
          </View>
        ))}

        {/* Check final */}
        <View style={styles.stepContainer}>
          <View style={styles.left}>
            <View style={[styles.circle, styles.checkCircle]}>
              <Text style={styles.checkText}>✓</Text>
            </View>
          </View>
          <View style={styles.right}>
            <Text style={styles.stepTitle}>¡Listo!</Text>
            <Text style={styles.stepDesc}>Has completado el proceso de admisión. Nos pondremos en contacto contigo.</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, backgroundColor: Colors.background },
  
  title: { fontSize: 28, fontWeight: 'bold', color: '#001F54', marginTop: 32, marginBottom: 24 },

  timeline: { paddingLeft: 8 },
  stepContainer: { flexDirection: 'row', marginBottom: 24 },
  left: { alignItems: 'center', marginRight: 16 },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#00509E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  checkCircle: { backgroundColor: '#22c55e' },
  checkText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  line: {
    width: 2,
    height: 60,
    backgroundColor: '#d1d5db',
    marginTop: 4,
  },
  right: { flex: 1, paddingTop: 6 },
  stepTitle: { fontSize: 16, fontWeight: '600', color: '#001F54', marginBottom: 4 },
  stepDesc: { fontSize: 14, color: '#4b5563' },
});