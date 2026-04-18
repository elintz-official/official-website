"use client";

import { useState } from "react";
import { publicApi } from "../lib/api";

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  experienceYears: "",
  linkedinUrl: "",
  resume: null
};

export function JobApplicationForm({ jobId, jobTitle }) {
  const [values, setValues] = useState(initialValues);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [status, setStatus] = useState({ loading: false, message: "", error: false });

  const handleChange = (field, value) => {
    setValues((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, message: "", error: false });

    try {
      if (!values.resume) {
        throw new Error("Please upload your resume before submitting.");
      }

      const formData = new FormData();
      formData.append("fullName", values.fullName);
      formData.append("email", values.email);
      formData.append("phone", values.phone);
      formData.append("experienceYears", values.experienceYears || "0");
      formData.append("linkedinUrl", values.linkedinUrl);
      formData.append("resume", values.resume);

      await publicApi.applyToJob(jobId, formData);
      setStatus({
        loading: false,
        message: `Application submitted successfully for ${jobTitle}.`,
        error: false
      });
      setValues(initialValues);
      setFileInputKey((prev) => prev + 1);
    } catch (error) {
      setStatus({
        loading: false,
        message: error.message || "Failed to submit application.",
        error: true
      });
    }
  };

  return (
    <div className="card-surface p-8">
      <h2 className="text-2xl font-semibold">Apply for this role</h2>
      <p className="mt-3 text-sm text-black/60">
        Fill in your details and upload your resume for admin review.
      </p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <input
          className="field"
          placeholder="Full name"
          required
          value={values.fullName}
          onChange={(event) => handleChange("fullName", event.target.value)}
        />
        <input
          className="field"
          type="email"
          placeholder="Email address"
          required
          value={values.email}
          onChange={(event) => handleChange("email", event.target.value)}
        />
        <input
          className="field"
          type="tel"
          placeholder="Phone number"
          minLength={8}
          required
          value={values.phone}
          onChange={(event) => handleChange("phone", event.target.value)}
        />
        <input
          className="field"
          type="number"
          min="0"
          max="50"
          placeholder="Experience in years"
          required
          value={values.experienceYears}
          onChange={(event) => handleChange("experienceYears", event.target.value)}
        />
        <input
          className="field"
          type="url"
          placeholder="LinkedIn URL (optional)"
          value={values.linkedinUrl}
          onChange={(event) => handleChange("linkedinUrl", event.target.value)}
        />
        <div className="space-y-2">
          <label className="text-sm font-medium text-black/70" htmlFor="resume">
            Upload resume
          </label>
          <input
            id="resume"
            key={fileInputKey}
            className="field file:mr-4 file:rounded-full file:border-0 file:bg-brand-700 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-800"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            onChange={(event) => handleChange("resume", event.target.files?.[0] || null)}
          />
          <p className="text-xs text-black/50">Accepted formats: PDF, DOC, DOCX. Max size 5 MB.</p>
        </div>
        <button
          type="submit"
          className="btn-primary w-full"
          disabled={status.loading || !values.resume}
        >
          {status.loading ? "Submitting..." : "Submit Application"}
        </button>
        {status.message ? (
          <p className={`text-sm ${status.error ? "text-red-600" : "text-brand-700"}`}>
            {status.message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
