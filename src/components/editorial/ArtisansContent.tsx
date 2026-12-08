import React from "react";
import Image from "next/image";
import { PlaceholderSpecBadge } from "@/components/ui/PlaceholderSpecBadge";

export function ArtisansContent() {
  return (
    <article className="w-full bg-[var(--background)] text-black">
      {/* 1. Opening Campaign Landscape */}
      <section className="w-full px-[var(--fluid-gutter)] pt-[1.5rem] md:pt-[2.5rem] pb-[var(--fluid-section-py)]">
        <div className="relative w-full aspect-[16/9] md:aspect-[21/10] overflow-hidden bg-[#ECE5D8]">
          <Image
            src="/placeholder-landscape.svg"
            alt="Birth collection group campaign"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <PlaceholderSpecBadge
            src="/placeholder-landscape.svg"
            ratio="21:10 Desktop / 16:9 Mobile"
            dimensions="2100 × 1000 px"
          />
        </div>

        {/* Birth Intro */}
        <div className="max-w-[48rem] mx-auto text-center pt-[3rem] md:pt-[4.5rem]">
          <p className="text-fluid-2xs uppercase tracking-[0.22em] text-[#666666] mb-[0.75rem] font-sans">
            The Artisans
          </p>
          <h1 className="text-fluid-2xl font-serif font-normal text-black mb-[1.5rem]">
            Birth
          </h1>
          <div className="space-y-[1.25rem] text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
            <p>
              Our first collection begins with Kalamkari, a craft deeply rooted in Andhra Pradesh
              and close to where we come from. We wanted to explore what this centuries old art
              could look like in the wardrobes of today: familiar in its roots, but unexpected in
              its expression.
            </p>
            <p>
              For us, Kalamkari was never about recreating the past. It was about understanding the
              craft, spending time with the people who keep it alive, and seeing where their
              incredible skill could take it next.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-[var(--color-border)]" />

      {/* 2. Sri Khalastiri: Home of Pen Kalamkari — The Kalam */}
      <section className="w-full px-[var(--fluid-gutter)] py-[var(--fluid-section-py)]">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-[2rem] md:gap-[3rem] items-center">
          <div className="md:col-span-6 space-y-[1.25rem]">
            <p className="text-fluid-2xs uppercase tracking-[0.18em] text-[#666666] font-sans">
              Sri Khalastiri: Home of Pen Kalamkari
            </p>
            <h2 className="text-fluid-xl font-serif font-normal text-black">
              The Kalam
            </h2>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              Before a single motif is drawn, the fabric has already been through its own journey.
              It is washed, treated with myrobalan and milk, dried, and prepared so the colours can
              hold their ground. Once the drawing begins, there is no rushing ahead. Each colour
              needs time to settle and dry before the next stage, or they can bleed and the work
              can be lost.
            </p>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              And then there is the hand itself. The artisans who freehand our motifs have spent
              years mastering the kalam, developing the control to draw directly onto fabric with
              remarkable precision. What looks effortless is years of practice, patience and
              repetition.
            </p>
            <p className="text-fluid-xs italic font-serif text-[#444444] pt-[0.5rem] border-t border-[var(--color-border)]">
              The Kalam: A bamboo pen wrapped in cotton to hold the black dye
            </p>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-[1rem]">
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-portrait.svg"
                alt="Artisan hand drawing with the bamboo kalam pen"
                fill
                sizes="(max-width: 767px) 50vw, 25vw"
                className="object-cover object-center"
              />
              <PlaceholderSpecBadge
                src="/placeholder-portrait.svg"
                ratio="3:4"
                dimensions="1200 × 1600 px"
              />
            </div>
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-editorial.svg"
                alt="Botanical Kalamkari motif artwork"
                fill
                sizes="(max-width: 767px) 50vw, 25vw"
                className="object-cover object-center"
              />
              <PlaceholderSpecBadge
                src="/placeholder-editorial.svg"
                ratio="3:4"
                dimensions="1200 × 1600 px"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-[var(--color-border)]" />

      {/* 3. Alchemy of Culture */}
      <section className="w-full px-[var(--fluid-gutter)] py-[var(--fluid-section-py)]">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-[2rem] md:gap-[3rem] items-center">
          <div className="md:col-span-6 order-2 md:order-1">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-editorial.svg"
                alt="Hand-painted Kalamkari motif development"
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <PlaceholderSpecBadge
                src="/placeholder-editorial.svg"
                ratio="4:5"
                dimensions="1400 × 1750 px"
              />
            </div>
          </div>

          <div className="md:col-span-6 order-1 md:order-2 space-y-[1.25rem]">
            <h2 className="text-fluid-xl font-serif font-normal text-black">
              Alchemy of Culture
            </h2>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              Culture is not fixed. It is inherited, interpreted and carried forward in new ways.
              For this collection, Kalamkari became a meeting point for different perspectives. We
              brought new motifs to Kalahasti, and the artisans brought generations of knowledge
              about the craft, its materials and its limitations.
            </p>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              What followed was months of experimentation, adapting each design until it could
              belong to Kalamkari without looking like the Kalamkari we already knew.
            </p>
            <p className="text-fluid-md font-serif italic text-black pt-[0.5rem]">
              The craft stayed rooted. The expression moved.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-[var(--color-border)]" />

      {/* 4. Production */}
      <section className="w-full px-[var(--fluid-gutter)] py-[var(--fluid-section-py)]">
        <div className="max-w-[50rem] mx-auto text-center space-y-[1.25rem]">
          <h2 className="text-fluid-xl font-serif font-normal text-black">
            Production
          </h2>
          <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
            We work with cotton, cotton silk, organza and crinkle chiffon, bringing Kalamkari onto
            fabrics that each behave differently under the hand. In Srikalahasti, our women artisans
            prepare, draw and paint each piece by hand, taking around two to three weeks to complete
            the Kalamkari fabric depending on the weather and the complexity of the design.
          </p>
          <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
            Organza and crinkle chiffon are particularly demanding, as their sheerness allows the
            dye to seep through more easily and requires greater control while painting. Once
            complete, the fabrics travel to our manufacturing partners to be cut and constructed
            into the garments of our first collection. Srikalahasthi Kalamkari is GI registered,
            recognising its connection to the region.
          </p>
        </div>
      </section>

      <div className="w-full h-[1px] bg-[var(--color-border)]" />

      {/* 5. Love, Akka */}
      <section className="w-full px-[var(--fluid-gutter)] py-[var(--fluid-section-py)]">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-[2rem] md:gap-[3rem] items-center">
          <div className="md:col-span-6 space-y-[1.25rem]">
            <h2 className="text-fluid-xl font-serif font-normal text-black">
              Love, Akka
            </h2>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              There is something special about watching Kalamkari come to life among the women who
              make it. The work unfolds alongside conversation, laughter and stories, creating a
              rhythm shaped by skill, sisterhood and joy. For many, Kalamkari is a livelihood and a
              source of independence, but it is also a space to share, encourage and grow alongside
              one another.
            </p>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              When we asked them to work with designs outside the traditional visual language, they
              met us with patience, curiosity and a willingness to experiment. And perhaps that is
              what makes each piece feel so human: a line may drift, a colour may soften, but every
              detail carries the hours of the hand that made it.
            </p>
          </div>

          <div className="md:col-span-6">
            <div className="relative w-full aspect-[3/2] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-landscape.svg"
                alt="Women artisans of Srikalahasti working together"
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <PlaceholderSpecBadge
                src="/placeholder-landscape.svg"
                ratio="3:2"
                dimensions="1500 × 1000 px"
              />
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
