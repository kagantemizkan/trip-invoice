import { useColors } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Header({ title }: { title: string }) {
  const colors = useColors();
  return (
    <View style={styles.container}>
      <Pressable style={[styles.button, { backgroundColor: colors.white, shadowColor: colors.background }]}>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </Pressable>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Pressable style={[styles.button, { backgroundColor: colors.white, shadowColor: colors.background }]}>
        <Ionicons name="share-outline" size={24} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  button: {
    padding: 12,
    borderRadius: 100,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
});
