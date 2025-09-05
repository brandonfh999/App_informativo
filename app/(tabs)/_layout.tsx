import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: any;
          if (route.name === "index") iconName = "home";
          else if (route.name === "carreras") iconName = "school";
          else if (route.name === "admision") iconName = "document-text";
          else if (route.name === "contacto") iconName = "mail";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#001F54",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Inicio" }} />
      <Tabs.Screen name="carreras" options={{ title: "Carreras" }} />
      <Tabs.Screen name="admision" options={{ title: "Admisión" }} />
      <Tabs.Screen name="contacto" options={{ title: "Contacto" }} />
    </Tabs>
  );
}
