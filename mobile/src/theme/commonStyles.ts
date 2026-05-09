import { StyleSheet } from "react-native";
import { COLORS } from "./colors";
import { SPACING } from "./spacing";

export const commonStyles = StyleSheet.create({
  // ===== CONTAINER STYLES =====
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  containerPadded: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
  },

  containerWithPaddingLarge: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },

  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },

  // ===== CARD & BOX STYLES =====
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  cardPadded: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  cardWithMargin: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  box: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
  },

  boxPadded: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 8,
  },

  borderBox: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: SPACING.md,
  },

  // ===== BUTTON STYLES =====
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  primaryButtonLarge: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  secondaryButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  dangerButton: {
    backgroundColor: COLORS.danger,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  outlineButton: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },

  // ===== BUTTON TEXT STYLES =====
  buttonText: {
    color: COLORS.white,
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },

  buttonTextSmall: {
    color: COLORS.white,
    textAlign: "center",
    fontWeight: "600",
    fontSize: 14,
  },

  outlineButtonText: {
    color: COLORS.primary,
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },

  buttonIcon: {
    color: "inherit",
  },

  // ===== TEXT STYLES =====
  heading1: {
    fontSize: 32,
    fontWeight: "700",
    color: COLORS.text,
    lineHeight: 40,
  },

  heading2: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
    lineHeight: 36,
  },

  heading3: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.text,
    lineHeight: 32,
  },

  heading4: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    lineHeight: 28,
  },

  heading5: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    lineHeight: 26,
  },

  heading6: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    lineHeight: 24,
  },

  bodyLarge: {
    fontSize: 18,
    fontWeight: "400",
    color: COLORS.text,
    lineHeight: 26,
  },

  bodyMedium: {
    fontSize: 16,
    fontWeight: "400",
    color: COLORS.text,
    lineHeight: 24,
  },

  bodySmall: {
    fontSize: 14,
    fontWeight: "400",
    color: COLORS.text,
    lineHeight: 20,
  },

  labelLarge: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.text,
    lineHeight: 20,
  },

  labelMedium: {
    fontSize: 12,
    fontWeight: "500",
    color: COLORS.text,
    lineHeight: 16,
  },

  labelSmall: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.textSecondary,
    lineHeight: 16,
  },

  caption: {
    fontSize: 12,
    fontWeight: "400",
    color: COLORS.textSecondary,
    lineHeight: 16,
  },

  // ===== INPUT STYLES =====
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    fontSize: 16,
    color: COLORS.text,
    backgroundColor: COLORS.white,
  },

  inputWithError: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    fontSize: 16,
    color: COLORS.text,
    backgroundColor: COLORS.white,
  },

  inputLarge: {
    height: 56,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    fontSize: 16,
    color: COLORS.text,
    backgroundColor: COLORS.white,
  },

  // ===== DROPDOWN STYLES =====
  dropdown: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.white,
  },

  dropdownWithError: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.white,
  },

  dropdownContainer: {
    borderRadius: 8,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },

  dropdownPlaceholder: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  dropdownSelected: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "500",
  },

  // ===== FLEX & LAYOUT =====
  flexRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },

  flexColumn: {
    flexDirection: "column",
  },

  flexCenter: {
    justifyContent: "center",
    alignItems: "center",
  },

  flexBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  flexAround: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  flexEvenly: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },

  flex1: {
    flex: 1,
  },

  // ===== DIVIDER STYLES =====
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  dividerThick: {
    height: 2,
    backgroundColor: COLORS.border,
  },

  // ===== ERROR & SUCCESS STATES =====
  errorText: {
    fontSize: 12,
    color: COLORS.danger,
    marginTop: SPACING.xs,
  },

  successText: {
    fontSize: 12,
    color: COLORS.success,
    marginTop: SPACING.xs,
  },

  warningText: {
    fontSize: 12,
    color: COLORS.warning,
    marginTop: SPACING.xs,
  },

  // ===== MARGIN UTILITIES (All spacing values) =====
  // Margin - all sides
  m0: { margin: SPACING[0] },
  m1: { margin: SPACING[1] },
  m2: { margin: SPACING[2] },
  m3: { margin: SPACING[3] },
  m4: { margin: SPACING[4] },
  m5: { margin: SPACING[5] },
  m6: { margin: SPACING[6] },
  m7: { margin: SPACING[7] },
  m8: { margin: SPACING[8] },
  m9: { margin: SPACING[9] },
  m10: { margin: SPACING[10] },
  m12: { margin: SPACING[12] },
  m14: { margin: SPACING[14] },
  m16: { margin: SPACING[16] },
  m20: { margin: SPACING[20] },
  m24: { margin: SPACING[24] },
  m28: { margin: SPACING[28] },
  m32: { margin: SPACING[32] },
  m36: { margin: SPACING[36] },
  m40: { margin: SPACING[40] },
  m44: { margin: SPACING[44] },
  m48: { margin: SPACING[48] },
  m52: { margin: SPACING[52] },
  m56: { margin: SPACING[56] },
  m60: { margin: SPACING[60] },
  m64: { margin: SPACING[64] },

  // Margin X (horizontal)
  mx0: { marginHorizontal: SPACING[0] },
  mx1: { marginHorizontal: SPACING[1] },
  mx2: { marginHorizontal: SPACING[2] },
  mx3: { marginHorizontal: SPACING[3] },
  mx4: { marginHorizontal: SPACING[4] },
  mx5: { marginHorizontal: SPACING[5] },
  mx6: { marginHorizontal: SPACING[6] },
  mx7: { marginHorizontal: SPACING[7] },
  mx8: { marginHorizontal: SPACING[8] },
  mx9: { marginHorizontal: SPACING[9] },
  mx10: { marginHorizontal: SPACING[10] },
  mx12: { marginHorizontal: SPACING[12] },
  mx14: { marginHorizontal: SPACING[14] },
  mx16: { marginHorizontal: SPACING[16] },
  mx20: { marginHorizontal: SPACING[20] },
  mx24: { marginHorizontal: SPACING[24] },
  mx28: { marginHorizontal: SPACING[28] },
  mx32: { marginHorizontal: SPACING[32] },
  mx36: { marginHorizontal: SPACING[36] },
  mx40: { marginHorizontal: SPACING[40] },
  mx44: { marginHorizontal: SPACING[44] },
  mx48: { marginHorizontal: SPACING[48] },
  mx52: { marginHorizontal: SPACING[52] },
  mx56: { marginHorizontal: SPACING[56] },
  mx60: { marginHorizontal: SPACING[60] },
  mx64: { marginHorizontal: SPACING[64] },

  // Margin Y (vertical)
  my0: { marginVertical: SPACING[0] },
  my1: { marginVertical: SPACING[1] },
  my2: { marginVertical: SPACING[2] },
  my3: { marginVertical: SPACING[3] },
  my4: { marginVertical: SPACING[4] },
  my5: { marginVertical: SPACING[5] },
  my6: { marginVertical: SPACING[6] },
  my7: { marginVertical: SPACING[7] },
  my8: { marginVertical: SPACING[8] },
  my9: { marginVertical: SPACING[9] },
  my10: { marginVertical: SPACING[10] },
  my12: { marginVertical: SPACING[12] },
  my14: { marginVertical: SPACING[14] },
  my16: { marginVertical: SPACING[16] },
  my20: { marginVertical: SPACING[20] },
  my24: { marginVertical: SPACING[24] },
  my28: { marginVertical: SPACING[28] },
  my32: { marginVertical: SPACING[32] },
  my36: { marginVertical: SPACING[36] },
  my40: { marginVertical: SPACING[40] },
  my44: { marginVertical: SPACING[44] },
  my48: { marginVertical: SPACING[48] },
  my52: { marginVertical: SPACING[52] },
  my56: { marginVertical: SPACING[56] },
  my60: { marginVertical: SPACING[60] },
  my64: { marginVertical: SPACING[64] },

  // Margin Top
  mt0: { marginTop: SPACING[0] },
  mt1: { marginTop: SPACING[1] },
  mt2: { marginTop: SPACING[2] },
  mt3: { marginTop: SPACING[3] },
  mt4: { marginTop: SPACING[4] },
  mt5: { marginTop: SPACING[5] },
  mt6: { marginTop: SPACING[6] },
  mt7: { marginTop: SPACING[7] },
  mt8: { marginTop: SPACING[8] },
  mt9: { marginTop: SPACING[9] },
  mt10: { marginTop: SPACING[10] },
  mt12: { marginTop: SPACING[12] },
  mt14: { marginTop: SPACING[14] },
  mt16: { marginTop: SPACING[16] },
  mt20: { marginTop: SPACING[20] },
  mt24: { marginTop: SPACING[24] },
  mt28: { marginTop: SPACING[28] },
  mt32: { marginTop: SPACING[32] },
  mt36: { marginTop: SPACING[36] },
  mt40: { marginTop: SPACING[40] },
  mt44: { marginTop: SPACING[44] },
  mt48: { marginTop: SPACING[48] },
  mt52: { marginTop: SPACING[52] },
  mt56: { marginTop: SPACING[56] },
  mt60: { marginTop: SPACING[60] },
  mt64: { marginTop: SPACING[64] },

  // Margin Bottom
  mb0: { marginBottom: SPACING[0] },
  mb1: { marginBottom: SPACING[1] },
  mb2: { marginBottom: SPACING[2] },
  mb3: { marginBottom: SPACING[3] },
  mb4: { marginBottom: SPACING[4] },
  mb5: { marginBottom: SPACING[5] },
  mb6: { marginBottom: SPACING[6] },
  mb7: { marginBottom: SPACING[7] },
  mb8: { marginBottom: SPACING[8] },
  mb9: { marginBottom: SPACING[9] },
  mb10: { marginBottom: SPACING[10] },
  mb12: { marginBottom: SPACING[12] },
  mb14: { marginBottom: SPACING[14] },
  mb16: { marginBottom: SPACING[16] },
  mb20: { marginBottom: SPACING[20] },
  mb24: { marginBottom: SPACING[24] },
  mb28: { marginBottom: SPACING[28] },
  mb32: { marginBottom: SPACING[32] },
  mb36: { marginBottom: SPACING[36] },
  mb40: { marginBottom: SPACING[40] },
  mb44: { marginBottom: SPACING[44] },
  mb48: { marginBottom: SPACING[48] },
  mb52: { marginBottom: SPACING[52] },
  mb56: { marginBottom: SPACING[56] },
  mb60: { marginBottom: SPACING[60] },
  mb64: { marginBottom: SPACING[64] },

  // Margin Left
  ml0: { marginLeft: SPACING[0] },
  ml1: { marginLeft: SPACING[1] },
  ml2: { marginLeft: SPACING[2] },
  ml3: { marginLeft: SPACING[3] },
  ml4: { marginLeft: SPACING[4] },
  ml5: { marginLeft: SPACING[5] },
  ml6: { marginLeft: SPACING[6] },
  ml7: { marginLeft: SPACING[7] },
  ml8: { marginLeft: SPACING[8] },
  ml9: { marginLeft: SPACING[9] },
  ml10: { marginLeft: SPACING[10] },
  ml12: { marginLeft: SPACING[12] },
  ml14: { marginLeft: SPACING[14] },
  ml16: { marginLeft: SPACING[16] },
  ml20: { marginLeft: SPACING[20] },
  ml24: { marginLeft: SPACING[24] },
  ml28: { marginLeft: SPACING[28] },
  ml32: { marginLeft: SPACING[32] },
  ml36: { marginLeft: SPACING[36] },
  ml40: { marginLeft: SPACING[40] },
  ml44: { marginLeft: SPACING[44] },
  ml48: { marginLeft: SPACING[48] },
  ml52: { marginLeft: SPACING[52] },
  ml56: { marginLeft: SPACING[56] },
  ml60: { marginLeft: SPACING[60] },
  ml64: { marginLeft: SPACING[64] },

  // Margin Right
  mr0: { marginRight: SPACING[0] },
  mr1: { marginRight: SPACING[1] },
  mr2: { marginRight: SPACING[2] },
  mr3: { marginRight: SPACING[3] },
  mr4: { marginRight: SPACING[4] },
  mr5: { marginRight: SPACING[5] },
  mr6: { marginRight: SPACING[6] },
  mr7: { marginRight: SPACING[7] },
  mr8: { marginRight: SPACING[8] },
  mr9: { marginRight: SPACING[9] },
  mr10: { marginRight: SPACING[10] },
  mr12: { marginRight: SPACING[12] },
  mr14: { marginRight: SPACING[14] },
  mr16: { marginRight: SPACING[16] },
  mr20: { marginRight: SPACING[20] },
  mr24: { marginRight: SPACING[24] },
  mr28: { marginRight: SPACING[28] },
  mr32: { marginRight: SPACING[32] },
  mr36: { marginRight: SPACING[36] },
  mr40: { marginRight: SPACING[40] },
  mr44: { marginRight: SPACING[44] },
  mr48: { marginRight: SPACING[48] },
  mr52: { marginRight: SPACING[52] },
  mr56: { marginRight: SPACING[56] },
  mr60: { marginRight: SPACING[60] },
  mr64: { marginRight: SPACING[64] },

  // ===== PADDING UTILITIES (All spacing values) =====
  // Padding - all sides
  p0: { padding: SPACING[0] },
  p1: { padding: SPACING[1] },
  p2: { padding: SPACING[2] },
  p3: { padding: SPACING[3] },
  p4: { padding: SPACING[4] },
  p5: { padding: SPACING[5] },
  p6: { padding: SPACING[6] },
  p7: { padding: SPACING[7] },
  p8: { padding: SPACING[8] },
  p9: { padding: SPACING[9] },
  p10: { padding: SPACING[10] },
  p12: { padding: SPACING[12] },
  p14: { padding: SPACING[14] },
  p16: { padding: SPACING[16] },
  p20: { padding: SPACING[20] },
  p24: { padding: SPACING[24] },
  p28: { padding: SPACING[28] },
  p32: { padding: SPACING[32] },
  p36: { padding: SPACING[36] },
  p40: { padding: SPACING[40] },
  p44: { padding: SPACING[44] },
  p48: { padding: SPACING[48] },
  p52: { padding: SPACING[52] },
  p56: { padding: SPACING[56] },
  p60: { padding: SPACING[60] },
  p64: { padding: SPACING[64] },

  // Padding X (horizontal)
  px0: { paddingHorizontal: SPACING[0] },
  px1: { paddingHorizontal: SPACING[1] },
  px2: { paddingHorizontal: SPACING[2] },
  px3: { paddingHorizontal: SPACING[3] },
  px4: { paddingHorizontal: SPACING[4] },
  px5: { paddingHorizontal: SPACING[5] },
  px6: { paddingHorizontal: SPACING[6] },
  px7: { paddingHorizontal: SPACING[7] },
  px8: { paddingHorizontal: SPACING[8] },
  px9: { paddingHorizontal: SPACING[9] },
  px10: { paddingHorizontal: SPACING[10] },
  px12: { paddingHorizontal: SPACING[12] },
  px14: { paddingHorizontal: SPACING[14] },
  px16: { paddingHorizontal: SPACING[16] },
  px20: { paddingHorizontal: SPACING[20] },
  px24: { paddingHorizontal: SPACING[24] },
  px28: { paddingHorizontal: SPACING[28] },
  px32: { paddingHorizontal: SPACING[32] },
  px36: { paddingHorizontal: SPACING[36] },
  px40: { paddingHorizontal: SPACING[40] },
  px44: { paddingHorizontal: SPACING[44] },
  px48: { paddingHorizontal: SPACING[48] },
  px52: { paddingHorizontal: SPACING[52] },
  px56: { paddingHorizontal: SPACING[56] },
  px60: { paddingHorizontal: SPACING[60] },
  px64: { paddingHorizontal: SPACING[64] },

  // Padding Y (vertical)
  py0: { paddingVertical: SPACING[0] },
  py1: { paddingVertical: SPACING[1] },
  py2: { paddingVertical: SPACING[2] },
  py3: { paddingVertical: SPACING[3] },
  py4: { paddingVertical: SPACING[4] },
  py5: { paddingVertical: SPACING[5] },
  py6: { paddingVertical: SPACING[6] },
  py7: { paddingVertical: SPACING[7] },
  py8: { paddingVertical: SPACING[8] },
  py9: { paddingVertical: SPACING[9] },
  py10: { paddingVertical: SPACING[10] },
  py12: { paddingVertical: SPACING[12] },
  py14: { paddingVertical: SPACING[14] },
  py16: { paddingVertical: SPACING[16] },
  py20: { paddingVertical: SPACING[20] },
  py24: { paddingVertical: SPACING[24] },
  py28: { paddingVertical: SPACING[28] },
  py32: { paddingVertical: SPACING[32] },
  py36: { paddingVertical: SPACING[36] },
  py40: { paddingVertical: SPACING[40] },
  py44: { paddingVertical: SPACING[44] },
  py48: { paddingVertical: SPACING[48] },
  py52: { paddingVertical: SPACING[52] },
  py56: { paddingVertical: SPACING[56] },
  py60: { paddingVertical: SPACING[60] },
  py64: { paddingVertical: SPACING[64] },

  // Padding Top
  pt0: { paddingTop: SPACING[0] },
  pt1: { paddingTop: SPACING[1] },
  pt2: { paddingTop: SPACING[2] },
  pt3: { paddingTop: SPACING[3] },
  pt4: { paddingTop: SPACING[4] },
  pt5: { paddingTop: SPACING[5] },
  pt6: { paddingTop: SPACING[6] },
  pt7: { paddingTop: SPACING[7] },
  pt8: { paddingTop: SPACING[8] },
  pt9: { paddingTop: SPACING[9] },
  pt10: { paddingTop: SPACING[10] },
  pt12: { paddingTop: SPACING[12] },
  pt14: { paddingTop: SPACING[14] },
  pt16: { paddingTop: SPACING[16] },
  pt20: { paddingTop: SPACING[20] },
  pt24: { paddingTop: SPACING[24] },
  pt28: { paddingTop: SPACING[28] },
  pt32: { paddingTop: SPACING[32] },
  pt36: { paddingTop: SPACING[36] },
  pt40: { paddingTop: SPACING[40] },
  pt44: { paddingTop: SPACING[44] },
  pt48: { paddingTop: SPACING[48] },
  pt52: { paddingTop: SPACING[52] },
  pt56: { paddingTop: SPACING[56] },
  pt60: { paddingTop: SPACING[60] },
  pt64: { paddingTop: SPACING[64] },

  // Padding Bottom
  pb0: { paddingBottom: SPACING[0] },
  pb1: { paddingBottom: SPACING[1] },
  pb2: { paddingBottom: SPACING[2] },
  pb3: { paddingBottom: SPACING[3] },
  pb4: { paddingBottom: SPACING[4] },
  pb5: { paddingBottom: SPACING[5] },
  pb6: { paddingBottom: SPACING[6] },
  pb7: { paddingBottom: SPACING[7] },
  pb8: { paddingBottom: SPACING[8] },
  pb9: { paddingBottom: SPACING[9] },
  pb10: { paddingBottom: SPACING[10] },
  pb12: { paddingBottom: SPACING[12] },
  pb14: { paddingBottom: SPACING[14] },
  pb16: { paddingBottom: SPACING[16] },
  pb20: { paddingBottom: SPACING[20] },
  pb24: { paddingBottom: SPACING[24] },
  pb28: { paddingBottom: SPACING[28] },
  pb32: { paddingBottom: SPACING[32] },
  pb36: { paddingBottom: SPACING[36] },
  pb40: { paddingBottom: SPACING[40] },
  pb44: { paddingBottom: SPACING[44] },
  pb48: { paddingBottom: SPACING[48] },
  pb52: { paddingBottom: SPACING[52] },
  pb56: { paddingBottom: SPACING[56] },
  pb60: { paddingBottom: SPACING[60] },
  pb64: { paddingBottom: SPACING[64] },

  // Padding Left
  pl0: { paddingLeft: SPACING[0] },
  pl1: { paddingLeft: SPACING[1] },
  pl2: { paddingLeft: SPACING[2] },
  pl3: { paddingLeft: SPACING[3] },
  pl4: { paddingLeft: SPACING[4] },
  pl5: { paddingLeft: SPACING[5] },
  pl6: { paddingLeft: SPACING[6] },
  pl7: { paddingLeft: SPACING[7] },
  pl8: { paddingLeft: SPACING[8] },
  pl9: { paddingLeft: SPACING[9] },
  pl10: { paddingLeft: SPACING[10] },
  pl12: { paddingLeft: SPACING[12] },
  pl14: { paddingLeft: SPACING[14] },
  pl16: { paddingLeft: SPACING[16] },
  pl20: { paddingLeft: SPACING[20] },
  pl24: { paddingLeft: SPACING[24] },
  pl28: { paddingLeft: SPACING[28] },
  pl32: { paddingLeft: SPACING[32] },
  pl36: { paddingLeft: SPACING[36] },
  pl40: { paddingLeft: SPACING[40] },
  pl44: { paddingLeft: SPACING[44] },
  pl48: { paddingLeft: SPACING[48] },
  pl52: { paddingLeft: SPACING[52] },
  pl56: { paddingLeft: SPACING[56] },
  pl60: { paddingLeft: SPACING[60] },
  pl64: { paddingLeft: SPACING[64] },

  // Padding Right
  pr0: { paddingRight: SPACING[0] },
  pr1: { paddingRight: SPACING[1] },
  pr2: { paddingRight: SPACING[2] },
  pr3: { paddingRight: SPACING[3] },
  pr4: { paddingRight: SPACING[4] },
  pr5: { paddingRight: SPACING[5] },
  pr6: { paddingRight: SPACING[6] },
  pr7: { paddingRight: SPACING[7] },
  pr8: { paddingRight: SPACING[8] },
  pr9: { paddingRight: SPACING[9] },
  pr10: { paddingRight: SPACING[10] },
  pr12: { paddingRight: SPACING[12] },
  pr14: { paddingRight: SPACING[14] },
  pr16: { paddingRight: SPACING[16] },
  pr20: { paddingRight: SPACING[20] },
  pr24: { paddingRight: SPACING[24] },
  pr28: { paddingRight: SPACING[28] },
  pr32: { paddingRight: SPACING[32] },
  pr36: { paddingRight: SPACING[36] },
  pr40: { paddingRight: SPACING[40] },
  pr44: { paddingRight: SPACING[44] },
  pr48: { paddingRight: SPACING[48] },
  pr52: { paddingRight: SPACING[52] },
  pr56: { paddingRight: SPACING[56] },
  pr60: { paddingRight: SPACING[60] },
  pr64: { paddingRight: SPACING[64] },

  // ===== ALIGNMENT & SIZE =====
  justifyCenter: {
    justifyContent: "center",
  },

  justifyStart: {
    justifyContent: "flex-start",
  },

  justifyEnd: {
    justifyContent: "flex-end",
  },

  itemsCenter: {
    alignItems: "center",
  },

  itemsStart: {
    alignItems: "flex-start",
  },

  itemsEnd: {
    alignItems: "flex-end",
  },

  itemsStretch: {
    alignItems: "stretch",
  },

  // ===== BORDER RADIUS =====
  rounded: {
    borderRadius: 4,
  },

  roundedMd: {
    borderRadius: 8,
  },

  roundedLg: {
    borderRadius: 12,
  },

  roundedXl: {
    borderRadius: 16,
  },

  roundedFull: {
    borderRadius: 999,
  },

  // ===== OPACITY & TRANSPARENCY =====
  opacityLight: {
    opacity: 0.5,
  },

  opacityMedium: {
    opacity: 0.7,
  },

  // ===== COLORS =====
  colorPrimary: {
    color: COLORS.text,
  },
  colorSecondary: {
    color: COLORS.textSecondary,
  },
  colorWhite: {
    color: COLORS.white,
  },
  colorWarning: {
    color: COLORS.warning,
  },
  colorDanger: {
    color: COLORS.danger,
  },
  colorSuccess: {
    color: COLORS.success,
  },

  //   ==== GAP =====
  gapSm: {
    gap: SPACING.sm,
  },
  gapMd: {
    gap: SPACING.md,
  },
  gapLg: {
    gap: SPACING.lg,
  },
});
