/**
 * Splits a comma-separated shipping address string into street line + city/PIN.
 */
export function parseShippingAddress(rawAddress) {
  const trimmed = (rawAddress ?? "").trim();
  if (!trimmed) {
    return { shippingAddressLine: "", shippingCityPin: "" };
  }

  const parts = trimmed
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 3) {
    return {
      shippingAddressLine: parts.slice(0, -2).join(", "),
      shippingCityPin: parts.slice(-2).join(", "),
    };
  }
  if (parts.length === 2) {
    return {
      shippingAddressLine: parts[0],
      shippingCityPin: parts[1],
    };
  }
  return {
    shippingAddressLine: trimmed,
    shippingCityPin: "",
  };
}
