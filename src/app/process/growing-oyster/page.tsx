import type { Metadata } from "next";
import OptionBar from "@/components/process/OptionBar";
import GrowingOyster from "@/components/process/GrowingOyster";
import { lines } from "@/lib/site";

export const metadata: Metadata = { title: "Process option 1: The growing Oyster" };

export default function Page() {
  const l = lines.find((x) => x.slug === "oysters")!;
  return (
    <>
      <OptionBar index={0} />
      <GrowingOyster steps={l.steps} intro={l.processIntro} />
      <OptionBar index={0} foot />
    </>
  );
}
