import Link from "next/link";
import { serviceAreas, site } from "@/lib/site";

export function ServiceAreas() {
  return (
    <section className="mt-16 border-y border-white/10 bg-gradient-to-b from-[#140c0c] to-black px-5 py-14 sm:px-8 lg:px-12">
      <p className="text-xs uppercase tracking-[0.22em] text-brand">Lahore coverage</p>
      <h2 className="mt-2 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
        Rent a car in Lahore — and near your area
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
        {site.name} arranges self-drive and with-driver hire across the city. Ask for pickup or
        delivery if you need a rent a car near Sabzazar, rent a car in Marghzar, or a car from
        DHA, Gulberg, Johar Town, Model Town, Township, Cantt, Bahria Town or the airport.
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {serviceAreas.map((area) => (
          <li key={area.name}>
            <Link
              href="/book/"
              className="block rounded-2xl border border-white/10 px-4 py-3 text-sm transition hover:border-brand/50 hover:bg-white/[0.03]"
            >
              <span className="font-semibold text-white">{area.phrase}</span>
              <span className="mt-1 block text-xs text-muted">{area.name}, Lahore</span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-3xl text-sm leading-7 text-zinc-300">
        Looking for rent a car in Lahore for a wedding, office week, Multan Road trip or airport
        transfer? Tell us the area, dates and car type on WhatsApp — we confirm availability before
        you book.
      </p>
    </section>
  );
}
