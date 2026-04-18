import { site } from "../data/site";

export function Footer() {
  const footerSocials = site.socials.filter(
    (social) => !["WhatsApp", "YouTube"].includes(social.label)
  );

  return (
    <footer className="bg-ink py-10 text-white">
      <div className="container-shell grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">{site.name}</h3>
          <p className="mt-3 text-sm text-white/70">{site.location}</p>
        </div>
        <div>
          <p className="text-sm text-white/70">Contact</p>
          <p className="mt-2 text-sm">{site.email}</p>
          <p className="text-sm">{site.phone}</p>
        </div>
        <div className="space-y-2">
          {footerSocials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="block text-sm text-white/70 hover:text-white"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
