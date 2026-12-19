export const cargoTypes = [
  "General goods",
  "Pallets or cartons",
  "Full container (20 ft / 40 ft)",
  "Machinery or equipment",
  "Household goods",
  "Other",
];

export const weightUnits = ["kg", "tonnes"];

/** Public key of the Cloudflare Turnstile widget. Its secret is in the env. */
export const turnstileSiteKey = "0x4AAAAAAG3C8HtOG2NRgIhe";

/** Set on the widget and checked by the server, so tokens only work here. */
export const turnstileAction = "quote";

/** Hidden field that people never see, so only robots fill it in. */
export const trapField = "extra_notes";
