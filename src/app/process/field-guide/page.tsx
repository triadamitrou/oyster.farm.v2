import type { Metadata } from "next";
import FieldGuide from "@/components/process/FieldGuide";
import OptionBar from "@/components/process/OptionBar";
import { lines } from "@/lib/site";

export const metadata: Metadata = { title: "Process option 5: The field guide" };

export default function Page() {
  const l = lines.find((x) => x.slug === "oysters")!;
  return (
    <>
      <OptionBar index={4} />
      <FieldGuide steps={l.steps} intro={l.processIntro} />
      <OptionBar index={4} foot />
    </>
  );
}
