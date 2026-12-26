export function AboutSection() {
  return (
    <section
      id="about"
      className="stone-studio-alt-bg relative scroll-mt-20 border-t border-white/70 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-poppins text-xs font-medium tracking-[0.14em] uppercase text-[#d93d00]">
            About
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#2b2f1e]">
            Hi, I’m <span className="italic text-[#ff4800]">Christy.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Framed High-Resolution Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-0 overflow-hidden rounded-2xl border border-white bg-white shadow-[inset_0_1.5px_0_rgba(255,255,255,1),0_26px_60px_-22px_rgba(43,47,30,0.28),0_4px_12px_-4px_rgba(43,47,30,0.08)]">
              <img
                src="/assets/aistudio/portrait.png_118a80aa.jpg_0bbb2e21_c46d8f22.jpg"
                alt="Portrait of Christy Silas seated behind her laptop"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[50%_18%]"
              />
              <div
                aria-hidden="true"
                className="gloss-image-sheen absolute inset-0 rounded-2xl"
              />
            </div>
            <p className="mt-3 flex items-center justify-between text-xs text-[#1c1e18]">
              <span className="font-medium text-[#2b2f1e]">Christy Silas</span>
              <span>AI Developer · Web &amp; Mobile</span>
            </p>
          </div>

          {/* Editorial Bio */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="max-w-2xl space-y-5 text-base leading-[1.7] text-[#2b2f1e]/90">
              <p>
                I design and build AI-powered web apps, mobile apps, and custom websites — taking
                ideas from a rough brief all the way to clean, shipped products people genuinely
                enjoy using.
              </p>
              <p className="text-[#1c1e18]">
                My work sits at the intersection of software engineering, product design, and
                practical AI workflows. By pairing modern development stacks with AI-accelerated
                building, I move quickly without cutting corners: thoughtful architecture, sharp
                typography, fast performance, and maintainable code directed by a human eye.
              </p>
            </div>

            {/* Glossy ceramic principles row */}
            <div className="mt-10 grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
              <div className="gloss-tile rounded-xl p-5">
                <p className="font-serif text-xl font-medium text-[#2b2f1e]">Full-Stack</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#1c1e18]">
                  Web apps, APIs, and responsive frontends built to scale cleanly.
                </p>
              </div>
              <div className="gloss-tile rounded-xl p-5">
                <p className="font-serif text-xl font-medium text-[#2b2f1e]">Cross-Platform</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#1c1e18]">
                  Mobile experiences crafted for iOS and Android from day one.
                </p>
              </div>
              <div className="gloss-tile rounded-xl p-5">
                <p className="font-serif text-xl font-medium text-[#2b2f1e]">AI-Native</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#1c1e18]">
                  Intelligent workflows integrated thoughtfully into real products.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
