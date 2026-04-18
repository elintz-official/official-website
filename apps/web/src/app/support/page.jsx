"use client";

import { FormCard } from "../../components/FormCard";
import { SectionTitle } from "../../components/SectionTitle";
import { publicApi } from "../../lib/api";

export default function SupportPage() {
  return (
    <main className="section-gap">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionTitle
            eyebrow="Support"
            title="Create a support ticket for product or service issues."
            description="Tickets are stored in the database and visible in the admin dashboard."
          />
        </div>
        <div>
        <FormCard
          title="Open a ticket"
          fields={[
            { name: "fullName", label: "Full name", required: true },
            { name: "email", label: "Email address", type: "email", required: true },
            { name: "phone", label: "Phone number" },
            { name: "subject", label: "Subject", required: true },
            { name: "issue", label: "Describe the issue", type: "textarea", required: true }
          ]}
          submitLabel="Create Ticket"
          onSubmit={publicApi.supportTicket}
          initialValues={{}}
        />
        </div>
      </div>
    </main>
  );
}
