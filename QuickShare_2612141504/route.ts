import { z } from "zod";
import { saveRequest } from "@/lib/db";

export const runtime = "nodejs";

type RequestBody = {
  name?: string;
  email?: string;
  phone?: string;
  birthDate?: string;
  gender?: string;
  city?: string;
  description?: string;
};

const contactSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(/^[+(\d][\d\s()+-]{4,19}$/, "Некорректный номер телефона"),
  gender: z
    .string()
    .trim()
    .refine((v) => v === "male" || v === "female", "Некорректный пол"),
});

export async function POST(request: Request) {
  let body: RequestBody = {};

  try {
    const parsed: unknown = await request.json();
    if (parsed && typeof parsed === "object") {
      body = parsed as RequestBody;
    }
  } catch {
    body = {};
  }

  const b = body as Record<string, unknown>;
  const fields = [
    "name",
    "email",
    "phone",
    "birthDate",
    "gender",
    "city",
    "description",
  ];
  const clean: Record<string, string> = {};
  for (const f of fields) {
    const v = typeof b[f] === "string" ? (b[f] as string).trim() : "";
    if (!v) {
      return Response.json(
        { ok: false, message: `Поле "${f}" не заполнено` },
        { status: 400 },
      );
    }
    clean[f] = v;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return Response.json(
      { ok: false, message: "Некорректный email" },
      { status: 400 },
    );
  }
  if (Number.isNaN(Date.parse(clean.birthDate))) {
    return Response.json(
      { ok: false, message: "Некорректная дата рождения" },
      { status: 400 },
    );
  }

  const contact = contactSchema.safeParse({
    phone: clean.phone,
    gender: clean.gender,
  });
  if (!contact.success) {
    return Response.json(
      { ok: false, message: contact.error.issues[0]?.message ?? "Некорректные данные" },
      { status: 400 },
    );
  }

  try {
    saveRequest({
      name: clean.name,
      email: clean.email,
      phone: contact.data.phone,
      birthDate: clean.birthDate,
      gender: contact.data.gender,
      city: clean.city,
      description: clean.description,
    });
  } catch {
    return Response.json(
      { ok: false, message: "Не удалось сохранить заявку" },
      { status: 500 },
    );
  }

  return Response.json(
    { ok: true, message: "заявка отправлена" },
    { status: 200 },
  );
}
