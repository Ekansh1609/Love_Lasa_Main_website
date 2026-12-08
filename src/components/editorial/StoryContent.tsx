import React from "react";
import Image from "next/image";
import { LoveLasaWordmark } from "@/components/ui/LoveLasaWordmark";
import { PlaceholderSpecBadge } from "@/components/ui/PlaceholderSpecBadge";

export function StoryContent() {
  return (
    <article className="w-full bg-[var(--background)] text-black">
      {/* 1. Opening Section + Founder Portrait (Top-aligned) */}
      <section className="w-full px-[var(--fluid-gutter)] pt-[2.5rem] md:pt-[4rem] pb-[var(--fluid-section-py)]">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-[2.5rem] md:gap-[3.5rem] items-start">
          <div className="md:col-span-6 space-y-[1.25rem]">
            <p className="text-fluid-2xs uppercase tracking-[0.22em] text-[#666666] font-sans">
              Our Story
            </p>
            <h1 className="text-fluid-2xl font-serif font-normal text-black leading-[1.2]">
              To the girl who yearns for connection.
            </h1>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              We think we spend a lot of our lives looking for little pieces of home. In a song. In
              a familiar smell. In the way a mother knows when something is wrong before you say a
              word. In the taste of something you didn&apos;t realise you missed. Little reminders of
              a place, a person or a feeling that feels like ours. And sometimes, in what we wear.
            </p>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              Maybe that is why what we wear can hold so much of us. Our memories, our influences,
              the places we&apos;ve been and the person we are becoming. Sometimes we wear it to
              belong. Sometimes to remember. And sometimes, simply because it feels like us.
            </p>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              I know this feeling well. Growing up in Qatar taught me that culture can be something
              you embrace, interpret and make your own. I watched people around me embrace theirs so
              effortlessly. I wondered why I couldn&apos;t do the same with mine. I love Indian
              clothing, but so much of what I found felt tied to occasions, tradition or silhouettes
              that didn&apos;t fit into my everyday life. I wanted something connected to where I
              came from, but still completely me.
            </p>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              I started looking for something in between. Something that carried where I came from
              without feeling like I had to dress for it. Something contemporary, but with a little
              more of me in it. Clothes that could belong in my everyday life, not just on special
              occasions.
            </p>
          </div>

          <div className="md:col-span-6">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-portrait.svg"
                alt="Founder portrait in Love Lasa"
                fill
                priority
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <PlaceholderSpecBadge
                src="/placeholder-portrait.svg"
                ratio="4:5"
                dimensions="1400 × 1750 px"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-[var(--color-border)]" />

      {/* 2. That Search Became LASA + Unreleased Maroon Outline Kalamkari */}
      <section className="w-full px-[var(--fluid-gutter)] py-[var(--fluid-section-py)]">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-[2.5rem] md:gap-[3.5rem] items-center">
          <div className="md:col-span-6 order-2 md:order-1">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-editorial.svg"
                alt="Unreleased maroon outline Kalamkari experiment"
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
              That search became LASA.
            </h2>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              A place to look at Indian craft with fresh eyes, while letting it evolve in its own
              way. There is still so much within our crafts left to explore, from the materials we
              use to the forms they can take. We are interested in that space where something feels
              familiar, yet somehow new.
            </p>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              We start with the craft itself. We look at how it is made, how it is being used, and
              where there might be room to take it somewhere unexpected. A new material, an
              unfamiliar construction, a detail that changes the way a familiar form feels. The
              craft is our starting point, not our limitation.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-[var(--color-border)]" />

      {/* 3. Moments In Between (Text centered between two photos) */}
      <section className="w-full px-[var(--fluid-gutter)] py-[var(--fluid-section-py)]">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-[1.5rem] md:gap-[2rem] items-center">
          <div className="md:col-span-4 order-2 md:order-1">
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-portrait.svg"
                alt="Founder working alongside artisans"
                fill
                sizes="(max-width: 767px) 100vw, 33vw"
                className="object-cover object-center"
              />
              <PlaceholderSpecBadge
                src="/placeholder-portrait.svg"
                ratio="3:4"
                dimensions="1200 × 1600 px"
              />
            </div>
          </div>

          <div className="md:col-span-4 order-1 md:order-2 space-y-[1.25rem] text-center md:text-left px-[0.25rem] md:px-[0.5rem]">
            <h2 className="text-fluid-xl font-serif font-normal text-black">
              We design for the moments in between.
            </h2>
            <p className="text-fluid-sm text-[#2b2b2b] font-sans leading-[1.75]">
              The Monday meeting, the coffee run, a weekend drink, a solo date, an afternoon at the
              mall. Pieces that can slip into the wardrobe you already have, styled your way,
              without needing a matching set or a special occasion. We believe the everyday deserves
              a little more.
            </p>
            <p className="text-fluid-sm text-[#2b2b2b] font-sans leading-[1.75]">
              A craft survives when people have a reason to choose it. For us, that means creating
              reasons for craft to exist in everyday wardrobes, not only in museums or on special
              occasions. We want to keep exploring what Indian techniques can become, while making
              the finished pieces desirable enough to be chosen, worn and worn again. The more
              people find a place for craft in their lives, the more naturally it can continue to
              evolve.
            </p>
          </div>

          <div className="md:col-span-4 order-3">
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-portrait.svg"
                alt="Love Lasa silhouettes in everyday lifestyle settings"
                fill
                sizes="(max-width: 767px) 100vw, 33vw"
                className="object-cover object-center"
              />
              <PlaceholderSpecBadge
                src="/placeholder-portrait.svg"
                ratio="3:4"
                dimensions="1200 × 1600 px"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-[var(--color-border)]" />

      {/* 4. Is This You? & Closing Sign-off */}
      <section className="w-full px-[var(--fluid-gutter)] py-[var(--fluid-section-py)]">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-[2.5rem] md:gap-[3.5rem] items-center">
          <div className="md:col-span-6 order-2 md:order-1 grid grid-cols-2 gap-[1rem]">
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-editorial.svg"
                alt="Handcrafted Indian textile craft details"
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
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#ECE5D8]">
              <Image
                src="/placeholder-portrait.svg"
                alt="Founder wearing Love Lasa in lifestyle setting"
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
          </div>

          <div className="md:col-span-6 order-1 md:order-2 space-y-[1.25rem]">
            <h2 className="text-fluid-xl font-serif font-normal text-black">
              Is this you?
            </h2>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              You like a little story behind what you wear. You notice beautiful textiles,
              thoughtful details and the hands behind them. You dress up for a coffee run because why
              not, style the same piece differently the following week, and never really wait for an
              occasion. You like clothes with character, but you make them your own.
            </p>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              Every LASA piece has passed through many hands, hours and decisions before it reaches
              you. We hope you wear it often, style it your way and let it become part of your
              everyday life. Because craft deserves more than a special occasion. It deserves to be
              lived in.
            </p>
            <p className="text-fluid-base text-[#2b2b2b] font-sans leading-[1.75]">
              And perhaps that&apos;s what we hope LASA can do, in its own small way: make culture
              feel a little closer, a little more exciting and a little more yours. Take what you
              inherit, make it your own, and keep it moving forward.
            </p>

            {/* Sign-off with Wordmark */}
            <div className="pt-[1.25rem] space-y-[0.5rem]">
              <p className="text-fluid-base font-serif italic text-black">Love,</p>
              <LoveLasaWordmark className="h-[2.25rem] md:h-[2.75rem] w-auto" />
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
