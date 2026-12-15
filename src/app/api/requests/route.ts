import { ZodError } from "zod";
import { saveRequest } from "@/lib/db";
import { leadSchema } from "@/lib/lead-schema";

export const runtime = "nodejs";

function fieldMessage(error: ZodError) {
  const issue = error.issues[0];
  return issue?.message ?? "Некорректные данные";
}

export async function POST(request: Request) {
  let body: unknown = {};

  try {
    const parsed: unknown = await request.json();
    if (parsed && typeof parsed === "object") {
      body = parsed;
    }
  } catch {
    body = {};
  }

  const result = leadSchema.safeParse(body);
  if (!result.success) {
    return Response.json(
      { ok: false, message: fieldMessage(result.error) },
      { status: 400 },
    );
  }

  try {
    saveRequest(result.data);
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
