import React from "react";
import { VALUE_PROPS } from "@/data/siteData";

export function ValueProps() {
  return (
    <>
      <section className="w-full bg-[#ffffff] py-10 md:py-[60px] m-0">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] md:gap-[40px] text-center">
            {VALUE_PROPS.map((prop, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center p-3 md:p-5">
                <h3 className="text-[11.9px] md:text-[14px] font-normal text-[#000000] tracking-normal mb-2 md:mb-2.5 leading-[1.3] font-sans">
                  {prop.heading}
                </h3>
                <p className="text-[11.7px] md:text-[13px] text-[#666666] leading-[1.6] font-sans m-0">
                  {prop.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width 1px light-gray divider matching live site */}
      <div className="w-full h-[1px] bg-[#e6e6e6]" />
    </>
  );
}
