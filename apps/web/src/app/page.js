import Link from "next/link";
import { Hero } from "../components/Hero";
import { SectionTitle } from "../components/SectionTitle";
import { VehicleShowcase } from "../components/VehicleShowcase";
import { publicServerApi } from "../lib/server-api";

export default async function HomePage() {
  const products = await publicServerApi.products().catch(() => null);
  const hasProducts = Array.isArray(products) && products.length > 0;

  return (
    <>
      <Hero hasProducts={hasProducts} />
      {hasProducts ? <VehicleShowcase products={products} /> : null}
      <section className="section-gap">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {[
            ["Events", "Showcase ELintz launches, activations, and community presence.", "/events"],
            ["Careers", "Attract talent with structured hiring and direct applications.", "/careers"],
            ["Support", "Capture customer issues cleanly and route them into support operations.", "/support"]
          ].map(([title, description, href]) => (
            <div key={title} className="card-surface p-8">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm text-black/60">{description}</p>
              <Link href={href} className="mt-6 inline-flex text-sm font-semibold text-brand-700">
                Explore
              </Link>
            </div>
          ))}
        </div>
      </section>
      <section className="section-gap bg-white">
        <div className="container-shell">
          <SectionTitle
            eyebrow="R&D"
            title="Innovation grounded in reliability."
            description="ELintz focuses on thermal safety, telemetry-driven support, and field-ready EV systems for Indian operating conditions."
          />
        </div>
      </section>
    </>
  );
}
