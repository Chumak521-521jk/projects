import { z } from "zod";
import leadFields from "./lead-fields.json";

// Единый набор полей заявки: форма, API, SQLite и CSV идут в этом порядке.
export type LeadField =
  | "name"
  | "email"
  | "phone"
  | "birthDate"
  | "gender"
  | "city"
  | "description";

export const leadFieldOrder = leadFields.fields as readonly LeadField[];

// Поле заявки -> колонка таблицы requests.
export const leadColumns = leadFields.columns as Record<LeadField, string>;

const required = (field: LeadField) => {
  const message = `Поле "${field}" не заполнено`;
  return z.string({ error: message }).trim().min(1, message);
};

export const leadSchema = z.object({
  name: required("name"),
  email: required("email").regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Некорректный email"),
  phone: required("phone").regex(/^[+(\d][\d\s()+-]{4,19}$/, "Некорректный номер телефона"),
  birthDate: required("birthDate").refine(
    (v) => !Number.isNaN(Date.parse(v)),
    "Некорректная дата рождения",
  ),
  gender: required("gender").refine((v) => v === "male" || v === "female", "Некорректный пол"),
  city: required("city"),
  description: required("description"),
});

export type Lead = z.infer<typeof leadSchema>;
