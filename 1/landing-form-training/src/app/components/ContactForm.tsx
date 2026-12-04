"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import styles from "./ContactForm.module.css";

type FieldName = "name" | "email" | "task";

type FormValues = Record<FieldName, string>;

type FormErrors = Partial<Record<FieldName, string>>;

const EMPTY_VALUES: FormValues = {
  name: "",
  email: "",
  task: "",
};

const EMPTY_TOUCHED: Record<FieldName, boolean> = {
  name: false,
  email: false,
  task: false,
};

const FIELD_ORDER: FieldName[] = ["name", "email", "task"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

const NAME_PATTERN = /^[А-ЯЁA-Z]/;

// Name must start with an uppercase letter
function startsWithUppercaseLetter(value: string): boolean {
  return NAME_PATTERN.test(value);
}

// Returns an error message per invalid field
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const name = values.name.trim();
  if (name === "") {
    errors.name = "Укажите имя.";
  } else if (name.length < 2) {
    errors.name = "Имя должно содержать минимум 2 символа.";
  } else if (/\d/.test(name)) {
    errors.name = "Имя не должно содержать цифр.";
  } else if (!startsWithUppercaseLetter(name)) {
    errors.name = "Имя должно начинаться с заглавной буквы.";
  }

  const email = values.email.trim();
  if (email === "") {
    errors.email = "Укажите email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Введите корректный email, например name@example.com.";
  }

  const task = values.task.trim();
  if (task === "") {
    errors.task = "Опишите задачу и сроки.";
  } else if (task.length < 10) {
    errors.task = "Добавьте пару деталей: минимум 10 символов.";
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [touched, setTouched] = useState<Record<FieldName, boolean>>(EMPTY_TOUCHED);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const taskRef = useRef<HTMLTextAreaElement>(null);

  const errors = validate(values);
  const errorCount = FIELD_ORDER.filter((field) => Boolean(errors[field])).length;
  const allFieldsEmpty = FIELD_ORDER.every((field) => values[field].trim() === "");

  const fieldError = (field: FieldName): string | undefined =>
    touched[field] || submitAttempted ? errors[field] : undefined;

  function focusField(field: FieldName) {
    const refs = { name: nameRef, email: emailRef, task: taskRef };
    refs[field].current?.focus();
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as FieldName;
    const { value } = event.target;

    setValues((current) => ({ ...current, [field]: value }));
    setSuccessMessage("");
  }

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as FieldName;

    setTouched((current) => ({ ...current, [field]: true }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitAttempted(true);
    setSuccessMessage("");

    const nextErrors = validate(values);
    const firstInvalidField = FIELD_ORDER.find((field) => Boolean(nextErrors[field]));

    if (firstInvalidField) {
      focusField(firstInvalidField);
      return;
    }

    setSuccessMessage(
      `Спасибо, ${values.name.trim()}! Заявка заполнена верно — в рабочем проекте она уже ушла бы менеджеру. Здесь данные остались в браузере: это демо без серверной отправки.`,
    );
    setValues(EMPTY_VALUES);
    setTouched(EMPTY_TOUCHED);
    setSubmitAttempted(false);
  }

  const showSummary = submitAttempted && errorCount > 0;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {showSummary && (
        <p className={styles.alert} role="alert">
          {allFieldsEmpty
            ? "Форма не отправлена: заполните все поля."
            : `Форма не отправлена: проверьте выделенные поля. Ошибок: ${errorCount}.`}
        </p>
      )}

      {successMessage && (
        <p className={styles.success} role="status">
          {successMessage}
        </p>
      )}

      <div className={styles.field}>
        <label className={styles.label} htmlFor="name">
          Имя <span className={styles.required}>*</span>
        </label>
        <input
          ref={nameRef}
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Анна"
          autoComplete="name"
          className={fieldError("name") ? `${styles.input} ${styles.invalid}` : styles.input}
          aria-invalid={fieldError("name") ? true : undefined}
          aria-describedby={fieldError("name") ? "name-error" : undefined}
        />
        {fieldError("name") ? (
          <span className={styles.error} id="name-error">
            {errors.name}
          </span>
        ) : (
          <span className={styles.hint}>Первая буква — заглавная.</span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">
          Email <span className={styles.required}>*</span>
        </label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          inputMode="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
          autoComplete="email"
          className={fieldError("email") ? `${styles.input} ${styles.invalid}` : styles.input}
          aria-invalid={fieldError("email") ? true : undefined}
          aria-describedby={fieldError("email") ? "email-error" : undefined}
        />
        {fieldError("email") ? (
          <span className={styles.error} id="email-error">
            {errors.email}
          </span>
        ) : (
          <span className={styles.hint}>Например: ivan@example.com</span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="task">
          Задача и сроки <span className={styles.required}>*</span>
        </label>
        <textarea
          ref={taskRef}
          id="task"
          name="task"
          rows={5}
          value={values.task}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Например: нужен лендинг для онлайн-школы, запуск к 1 июня"
          className={fieldError("task") ? `${styles.textarea} ${styles.invalid}` : styles.textarea}
          aria-invalid={fieldError("task") ? true : undefined}
          aria-describedby={fieldError("task") ? "task-error" : undefined}
        />
        {fieldError("task") ? (
          <span className={styles.error} id="task-error">
            {errors.task}
          </span>
        ) : (
          <span className={styles.hint}>Минимум 10 символов.</span>
        )}
      </div>

      <div className={styles.actions}>
        <button className={styles.button} type="submit">
          Отправить заявку
        </button>
        <span className={styles.note}>* — обязательные поля</span>
      </div>
    </form>
  );
}

