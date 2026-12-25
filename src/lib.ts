// Real client contacts (veon/client.json → company.contacts, socials).
export const PHONE_HREF = "tel:+380352432306";
export const PHONE_TEXT = "(0352) 43-23-06";
export const EMAIL = "office@tbc.com.ua";
export const EMAIL_JOBS = "tbc.com.ua@gmail.com";
export const ADDRESS = "вул. Шептицького, 4, Тернопіль";
export const MAP_HREF = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Тернопіль, вулиця Шептицького, 4");
export const FACEBOOK = "https://www.facebook.com/tekhnobudcentr/";
export const mailto = (to: string, subject?: string) => `mailto:${to}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
