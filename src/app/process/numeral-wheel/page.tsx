import type { Metadata } from "next";
import OptionBar from "@/components/process/OptionBar";
import NumeralWheel from "@/components/process/NumeralWheel";
import { lines } from "@/lib/site";

export const metadata: Metadata = { title: "Process option 4: The numeral wheel" };

export default function Page() {
  const l = lines.find((x) => x.slug === "oysters")!;
  return (
    <>
      <OptionBar index={3} />
      <NumeralWheel steps={l.steps} intro={l.processIntro} />
      <OptionBar index={3} foot />
    </>
  );
}
