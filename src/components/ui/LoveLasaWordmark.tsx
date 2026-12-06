import React from "react";
import Image from "next/image";

interface LoveLasaWordmarkProps {
  className?: string;
  priority?: boolean;
}

export function LoveLasaWordmark({
  className = "h-[1.75rem] w-auto",
  priority = false,
}: LoveLasaWordmarkProps) {
  return (
    <Image
      src="/love-lasa-logo.png"
      alt="Love Lasa"
      width={1024}
      height={203}
      priority={priority}
      className={`object-contain select-none ${className}`}
    />
  );
}
