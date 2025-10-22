import Invoice from "@/components/Invoice";
import Header from "@/components/UI/Header";
import { useColors } from "@/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <Header title="Payment Status" />
      <Invoice />
      <View style={styles.divider} />
      <View style={styles.footer}>
        <View style={styles.paymentMethod}>
          <Text style={styles.paymentMethodText}>Payment Method</Text>
          <View style={styles.paymentMethodContent}>
            <Text style={styles.paymentMethodText}>Visa Ending 2986</Text>
            <View style={styles.visaIcon} />
          </View>
        </View>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Pay Now</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: "#E2E3E6",
    marginHorizontal: 16,
  },
  footer: {
    gap: 8,
    marginHorizontal: 16,
  },
  button: {
    padding: 15,
    borderRadius: 12,
    backgroundColor: "#2E303F",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#3E404F",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 3,
    shadowColor: "#000000",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  visaIcon: {
    width: 34,
    height: 28,
    backgroundColor: "#1434C8",
    borderRadius: 4,
  },
  paymentMethodContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  paymentMethod: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  paymentMethodText: {
    fontSize: 15,
    fontWeight: "400",
    color: "#46556C",
  },
});
