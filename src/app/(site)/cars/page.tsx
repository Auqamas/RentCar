import type { Metadata } from "next";
import { Suspense } from "react";
import { CarsFleetClient } from "@/components/CarsFleetClient";
import { getPublicCars } from "@/lib/cars";

export const metadata: Metadata = {
  title: "Cars for Rent in Lahore",
  description:
    "Browse cars for rent in Lahore — economy, sedan, family and premium SUVs. Pickup near Sabzazar, Marghzar, DHA, Gulberg, Johar Town and Lahore Airport.",
};

export default async function CarsPage() {
  const cars = await getPublicCars();

  return (
    <div className="pb-20">
      <section className="border-b border-white/10 bg-gradient-to-br from-[#211010] to-black px-5 py-12 sm:px-8 lg:px-12">
        <p className="text-xs uppercase tracking-[0.22em] text-brand">Available fleet</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Rent a car in Lahore — choose your ride
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
          City cars, sedans, family options and premium SUVs for rent a car near Sabzazar,
          Marghzar, DHA, Gulberg, Johar Town and more. Open any car, then send your dates.
        </p>
      </section>
      <div className="pt-10">
        <Suspense fallback={<div className="px-5 text-muted sm:px-8 lg:px-12">Loading fleet…</div>}>
          <CarsFleetClient cars={cars} />
        </Suspense>
      </div>
    </div>
  );
}
