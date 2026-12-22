import LiveFloorAndCustomSection from '../components/sections/LiveFloorAndCustomSection';
import EngineeringDeskSection from '../components/sections/EngineeringDeskSection';

export default function EngineeringPage() {
  return (
    <main>
      <div className="w-full px-4 py-10 sm:px-6 lg:px-10 xl:px-14">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-astro">
          PE Submittals · Plant Telemetry · ACI / PCI QC
        </span>
        <h1 className="mt-1.5 font-display text-3xl font-extrabold text-navy sm:text-4xl">
          Engineering Desk &amp; Live Production Floor
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-navy/75">
          Real-time automated batching, rebar alignment, steam curing telemetry, and licensed civil engineering submittal coordination.
        </p>
      </div>
      <LiveFloorAndCustomSection />
      <EngineeringDeskSection />
    </main>
  );
}
