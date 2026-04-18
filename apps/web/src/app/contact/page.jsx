"use client";

import { FormCard } from "../../components/FormCard";
import { SectionTitle } from "../../components/SectionTitle";
import { site } from "../../data/site";
import { publicApi } from "../../lib/api";

export default function ContactPage() {
  return (
    <main className="section-gap">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionTitle
            eyebrow="Contact"
            title="Reach the ELintz sales and support team."
            description="All inbound contact requests are stored for CRM follow-up."
          />
          <div className="mt-8 card-surface p-8">
            <p className="text-sm text-black/50">Email</p>
            <p className="mt-2">{site.email}</p>
            <p className="mt-6 text-sm text-black/50">Address</p>
            <p className="mt-2">{site.location}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {site.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="btn-secondary">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div>
        <FormCard
          title="Send a message"
          description="Ideal for partnerships, sales inquiries, and general contact."
          fields={[
            { name: "name", label: "Full name", required: true },
            { name: "email", label: "Email address", type: "email", required: true },
            { name: "phone", label: "Phone number" },
            { name: "message", label: "Message", type: "textarea", required: true }
          ]}
          onSubmit={publicApi.contact}
          initialValues={{ name: "", email: "", phone: "", message: "" }}
        />
        </div>
      </div>
    </main>
  );
}
