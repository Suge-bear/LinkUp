import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Event } from "../types/event";

type Props = {
  event: Event;
};

export default function EventCard({ event }: Props) {
  return (
  <Pressable
  onPress={() =>
    router.push(`/event/${event.id}`)
  }
    >   
      <View style={styles.card}>
        <Text style={styles.title}>
        {event.title}
        </Text>

        <Text>
        📍 {event.location}
        </Text>

        <Text>
        {event.description}
        </Text>
      </View>
    </Pressable> 
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    marginVertical: 10,
    width: "90%",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
});