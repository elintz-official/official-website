import { SectionTitle } from "./SectionTitle";

export function VehicleShowcase({ products = [] }) {
  return (
    <section id="product-line" className="section-gap">
      <div className="container-shell">
        <SectionTitle
          eyebrow="Product Line"
          title="Built for personal mobility and commercial scale."
          description="The ELintz product story blends design, durability, and connected EV intelligence."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((vehicle) => (
            <article key={vehicle.name} className="card-surface p-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">{vehicle.name}</h3>
                <span className="rounded-full bg-brand-50 px-4 py-2 text-sm text-brand-700">
                  {vehicle.badge || "New"}
                </span>
              </div>
              <p className="mt-4 text-black/65">{vehicle.blurb}</p>
              <div className="mt-8 flex gap-6 text-sm">
                <div>
                  <p className="text-black/50">Range</p>
                  <p className="mt-1 font-semibold">{vehicle.range}</p>
                </div>
                <div>
                  <p className="text-black/50">Top Speed</p>
                  <p className="mt-1 font-semibold">{vehicle.topSpeed}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
