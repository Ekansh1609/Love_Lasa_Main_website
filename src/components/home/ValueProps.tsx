import React from "react";
import { VALUE_PROPS } from "@/data/siteData";

export function ValueProps() {
  return (
    <>
      <section className="w-full bg-[var(--background)] py-[var(--fluid-section-py)] m-0">
        <div className="w-full px-[var(--fluid-gutter)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1.75rem] md:gap-[2.5rem] lg:gap-[3.5rem] text-center">
            {VALUE_PROPS.map((prop, idx) => (
              <div key={idx} className="flex flex-col items-center justify-start p-[0.5rem] sm:p-[1rem]">
                <h3 className="text-fluid-lg font-medium text-black tracking-normal mb-[0.625rem] md:mb-[0.75rem] font-sans min-h-[1.4em] md:min-h-[2.7em] xl:min-h-0 flex items-center justify-center">
                  {prop.heading}
                </h3>
                <p className="text-fluid-sm text-[#555555] font-sans m-0 max-w-[26rem]">
                  {prop.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section divider */}
      <div className="w-full h-[1px] bg-[#e6e6e6]" />
    </>
  );
}
