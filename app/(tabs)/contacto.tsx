import { View, Text, StyleSheet, TextInput, Button, ScrollView } from "react-native";

export default function ContactScreen() {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16, paddingBottom: 32 }} style={styles.container}>
      {/* Encabezado */}
      <Text style={styles.title}>Contacto</Text>
      <Text style={styles.subtitle}>Estamos aquí para ayudarte</Text>

      {/* Información de Contacto */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Información de Contacto</Text>
        <Text style={styles.info}>Instituto Superior Universitario Japón</Text>
        <Text style={styles.motto}>“Amor al Conocimiento”</Text>
        <Text style={styles.info}>📞 Teléfonos</Text>
      </View>

      {/* Servicios */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Servicios Disponibles</Text>
        <Text>✅ Sistema Académico</Text>
        <Text>✅ Bienestar Institucional</Text>
        <Text>✅ Plataforma Pao Presencial</Text>
        <Text>✅ Investigación e Innovación</Text>
        <Text>✅ Plataforma Pao En Línea</Text>
        <Text>✅ Vinculación con la Sociedad</Text>
      </View>

      {/* Formulario */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Envíanos un Mensaje</Text>

        <Text style={styles.label}>Nombre Completo *</Text>
        <TextInput placeholder="Tu nombre completo" style={styles.input} />

        <Text style={styles.label}>Email *</Text>
        <TextInput placeholder="tu@email.com" style={styles.input} keyboardType="email-address" />

        <Text style={styles.label}>Teléfono (Opcional)</Text>
        <TextInput placeholder="09xxxxxxxx" style={styles.input} keyboardType="phone-pad" />

        <Text style={styles.label}>Carrera de Interés (Opcional)</Text>
        <TextInput placeholder="¿Qué carrera te interesa?" style={styles.input} />

        <Text style={styles.label}>Mensaje *</Text>
        <TextInput
          placeholder="Escribe tu consulta o mensaje aquí..."
          style={[styles.input, { height: 100 }]}
          multiline
        />

        <Button title="Enviar" onPress={() => alert("Mensaje enviado ✅")} color="#00509E" />

        <Text style={styles.note}>
          * Campos obligatorios. Nos pondremos en contacto contigo pronto.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },

  title: { fontSize: 24, fontWeight: "bold", marginTop: 40, marginBottom: 4, color: "#001F54" },
  subtitle: { fontSize: 16, marginBottom: 20, color: "#333" },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8, color: "#00509E" },
  info: { fontSize: 14, color: "#333" },
  motto: { fontSize: 14, fontStyle: "italic", color: "#777", marginBottom: 8 },

  label: { fontSize: 14, fontWeight: "600", marginTop: 8, marginBottom: 4, color: "#001F54" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  note: { fontSize: 12, fontStyle: "italic", color: "#666", marginTop: 8 },
});