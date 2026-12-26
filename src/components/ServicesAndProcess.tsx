import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS, SERVICES } from '../data/portfolio';

interface ServicesAndProcessProps {
  onSelectService: (scopeLabel: string) => void;
}

export function ServicesAndProcess({ onSelectService }: ServicesAndProcessProps) {
  return (
    <>
      {/* Services Section */}
      <section
        id="services"
        className="stone-studio-bg relative scroll-mt-20 border-t border-white/75 py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-poppins text-xs font-medium tracking-[0.14em] uppercase text-[#d93d00]">
              Services
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium italic leading-[1.08] tracking-[-0.02em] text-[#2b2f1e]">
              How I can help.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SERVICES.map((service) => (
              <button
                key={service.title}
                type="button"
                onClick={() => onSelectService(service.scopeLabel)}
                className="gloss-card group flex items-start justify-between gap-6 rounded-2xl px-6 py-7 text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <div>
                  <h3 className="font-serif text-xl font-medium tracking-tight text-[#2b2f1e] transition-colors group-hover:text-[#ff4800] sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#1c1e18]">
                    {service.description}
                  </p>
                </div>
                <ArrowUpRight className="mt-1.5 h-4 w-4 shrink-0 text-[#1c1e18] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff4800]" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="stone-studio-alt-bg relative border-t border-white/75 py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-poppins text-xs font-medium tracking-[0.14em] uppercase text-[#d93d00]">
              Process
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#2b2f1e]">
              How a project comes <span className="italic text-[#ff4800]">together.</span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="gloss-tile flex flex-col rounded-2xl border-t-2 border-t-[#2b2f1e]/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-t-[#ff4800]"
              >
                <h3 className="font-serif text-xl font-medium text-[#2b2f1e]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#1c1e18]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
