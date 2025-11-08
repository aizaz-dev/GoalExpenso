import { StyleSheet } from "react-native";
import colors from "../constants/colors";

export const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  hello: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.text,
  },

  summaryBox: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 4,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  summaryLabel: {
    color: colors.textMuted,
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
  },

  goalCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  goalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  goalTarget: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 8,
    marginTop: 4,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: colors.primaryLight,
    borderRadius: 8,
    overflow: "hidden",
  },
  progressBarFill: {
    height: 8,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  goalAmount: {
    fontSize: 13,
    color: colors.text,
    marginTop: 8,
  },
});
