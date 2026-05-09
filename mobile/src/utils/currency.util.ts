export const formattedPrice = (
  amount: number,
  currency: string = "INR",
): string => {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
    }).format(amount);
  } catch (error) {
    console.error("Error formatting price:", error);
    return amount.toString();
  }
};
