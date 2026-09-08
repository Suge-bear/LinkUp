import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Switch, Text, TextInput, View } from "react-native";
import PrimaryButton from "../../components/PrimaryButton";
import { createEvent } from "../../services/eventService";
export default function CreateScreen() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [hostName, setHostName] = useState("");
  const [maxCapacity, setMaxCapacity] = useState("");
  const [requiresApproval, setRequiresApproval] = useState(false);
  const [tags, setTags] = useState("");

  <View style={styles.switchRow}>
    <Text>Require host approval?</Text>

    <Switch
      value={requiresApproval}
      onValueChange={setRequiresApproval}
    />
  </View>

  async function handleCreateEvent() {
  try {
    await createEvent({
      title,
      description,
      location,
      eventDate,
      hostName,
      maxCapacity: Number(maxCapacity),
      requiresApproval,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag !== ""),
    });

    console.log("✅ Event created!");

    setTitle("");
    setDescription("");
    setLocation("");
    setEventDate("");
    setHostName("");
    setMaxCapacity("");
    setRequiresApproval(false);
    setTags("");

    router.navigate("/");
  } catch (error) {
    console.error("Failed to create event:", error);
  }
}

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Create Event
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Event Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        style={styles.input}
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
      />

      <TextInput
      style={styles.input}
      placeholder="Date and Time"
      value={eventDate}
      onChangeText={setEventDate}
      />

      <TextInput
      style={styles.input}
      placeholder="Host Name"
      value={hostName}
      onChangeText={setHostName}
      />

      <TextInput
      style={styles.input}
      placeholder="Maximum Guests"
      value={maxCapacity}
      onChangeText={setMaxCapacity}
      keyboardType="numeric"
      />

      <TextInput
      style={styles.input}
      placeholder="Tags (separate with commas)"
      value={tags}
      onChangeText={setTags}
      />

      <View style={styles.switchRow}>
        <Text>Require host approval?</Text>

        <Switch
          value={requiresApproval}
          onValueChange={setRequiresApproval}
        />
      </View>
       
      <PrimaryButton
        title="Create Event"
        onPress={handleCreateEvent}
      />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
  },

});