import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import EventCard from "../../components/EventCard";
import { supabase } from "../../lib/supabase";
import { Event } from "../../types/event";

export default function HomeScreen() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    loadEvents();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, [])
  );

  async function loadEvents() {
    const { data, error } = await supabase
      .from("events")
      .select("*");

    if (error) {
      console.log(error);
      return;
    }

    setEvents(data || []);
  }

  return (
    <ScrollView>
      <View
        style={{
          alignItems: "center",
          paddingTop: 20,
        }}
      >
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}
      </View>
    </ScrollView>
  );
}