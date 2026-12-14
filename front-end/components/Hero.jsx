import HeroScrollSequence from "@/components/HeroScrollSequence";
import {
  ArrowUpRight,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Cell+Repair+Otay+Ranch+Town+Center+2015+Birch+Rd+Chula+Vista+CA+91915";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f6f2] text-neutral-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_15%,rgba(241,29,75,0.08),transparent_32%)]"
      />

      <div className="container relative mx-auto px-6 pb-10 pt-9 md:px-8 md:pb-12 md:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.72fr)] lg:gap-14">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
              <span className="h-2 w-2 rounded-full bg-[#f11d4b]" />
              Local repair studio · Otay Ranch
            </p>

            <h1 className="max-w-[19ch] text-[2.55rem] font-semibold leading-[1.04] tracking-[-0.055em] text-neutral-950 sm:text-5xl lg:text-[3.55rem]">
              A precision smartphone repair studio for screen restoration and
              device care.
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base sm:leading-7">
              Expert iPhone, Samsung, and tablet repairs at Otay Ranch Town
              Center. Most common fixes are ready in 20–30 minutes.
            </p>
          </div>

          <aside className="relative rounded-2xl border border-neutral-200 bg-white/90 p-5 shadow-[0_12px_35px_rgba(24,24,27,0.07)] sm:p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c90f38]">
              Contact & location
            </p>

            <div className="mt-3 flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-medium text-neutral-500">
                  <Phone aria-hidden="true" size={14} strokeWidth={1.8} />
                  Call or text a technician
                </p>
                <a
                  href="tel:+16195139994"
                  className="mt-1 inline-block text-xl font-semibold tracking-tight text-neutral-950 transition hover:text-[#c90f38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e41443] sm:text-2xl"
                >
                  (619) 513-9994
                </a>
              </div>
              <a
                href="sms:+16195139994"
                className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-300 px-3.5 py-2 text-xs font-semibold text-neutral-700 transition hover:border-neutral-500 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e41443]"
              >
                <MessageSquare aria-hidden="true" size={13} strokeWidth={1.8} />
                Text us
              </a>
            </div>

            <div className="my-4 border-t border-neutral-200" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-medium text-neutral-500">
                  <MapPin aria-hidden="true" size={14} strokeWidth={1.8} />
                  Visit our repair studio
                </p>
                <p className="mt-1 text-sm font-semibold text-neutral-950">
                  Otay Ranch Town Center
                </p>
                <p className="mt-0.5 text-sm leading-5 text-neutral-600">
                  2015 Birch Rd, Chula Vista, CA 91915
                </p>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#c90f38] underline decoration-[#c90f38]/30 underline-offset-4 transition hover:decoration-[#c90f38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e41443]"
              >
                Directions
                <ArrowUpRight aria-hidden="true" size={13} strokeWidth={1.8} />
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-8 md:mt-10">
          <HeroScrollSequence />
        </div>
      </div>
    </section>
  );
}
