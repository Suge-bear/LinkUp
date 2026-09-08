import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { getEventById } from "../../services/eventService";
import { Event } from "../../types/event";

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams();

  const [event, setEvent] = useState<Event | null>(null);

  useEffect(() => {
    loadEvent();
  }, []);

  async function loadEvent() {
    const data = await getEventById(id as string);
    setEvent(data);
  }

  if (!event) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{event.title}</Text>

      <Text>{event.description}</Text>

      <Text style={styles.location}>
        📍 {event.location}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  location: {
    marginTop: 20,
    fontSize: 16,
  },
});