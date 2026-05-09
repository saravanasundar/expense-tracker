import { StyleSheet } from "react-native";
import { COLORS } from "./colors";
import { SPACING } from "./spacing";

// Re-export common styles for backward compatibility
export { commonStyles } from "./commonStyles";

// Legacy global styles - kept for backward compatibility
// Use commonStyles instead
export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: 10,
    marginBottom: SPACING.md,
  },
  secondaryButton: {
    backgroundColor: COLORS.secondary,
    padding: SPACING.md,
    borderRadius: 10,
    marginBottom: SPACING.md,
  },
  buttonTextStyle: {
    color: COLORS.white,
    textAlign: "center",
  },
});
