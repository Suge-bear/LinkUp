import { useEffect } from "react"
import { Text } from "react-native"
import { supabase } from "../lib/supabase"

export default function Test() {

  useEffect(() => {
    loadEvents()
  }, [])

  async function loadEvents() {
    const { data } =
      await supabase
        .from("events")
        .select("*")

    console.log(data)
  }

  return (
    <Text>Testing...</Text>
  )
}