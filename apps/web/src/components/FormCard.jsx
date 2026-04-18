"use client";

import { useState } from "react";

export function FormCard({ title, description, fields, onSubmit, submitLabel = "Submit", initialValues = {} }) {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState({ loading: false, message: "", error: false });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, message: "", error: false });
    try {
      await onSubmit(values);
      setStatus({ loading: false, message: "Submitted successfully.", error: false });
      setValues(initialValues);
    } catch (error) {
      setStatus({ loading: false, message: error.message, error: true });
    }
  };

  return (
    <div className="card-surface p-8">
      <h3 className="text-2xl font-semibold">{title}</h3>
      {description ? <p className="mt-3 text-sm text-black/60">{description}</p> : null}
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        {fields.map((field) =>
          field.type === "textarea" ? (
            <textarea
              key={field.name}
              placeholder={field.label}
              className="field min-h-32"
              required={field.required}
              value={values[field.name] || ""}
              onChange={(event) => setValues((prev) => ({ ...prev, [field.name]: event.target.value }))}
            />
          ) : (
            <input
              key={field.name}
              type={field.type || "text"}
              placeholder={field.label}
              className="field"
              required={field.required}
              value={values[field.name] || ""}
              onChange={(event) => setValues((prev) => ({ ...prev, [field.name]: event.target.value }))}
            />
          )
        )}
        <button type="submit" className="btn-primary w-full" disabled={status.loading}>
          {status.loading ? "Please wait..." : submitLabel}
        </button>
        {status.message ? (
          <p className={`text-sm ${status.error ? "text-red-600" : "text-brand-700"}`}>{status.message}</p>
        ) : null}
      </form>
    </div>
  );
}
