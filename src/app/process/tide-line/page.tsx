import type { Metadata } from "next";
import OptionBar from "@/components/process/OptionBar";
import TideLine from "@/components/process/TideLine";
import { lines } from "@/lib/site";

export const metadata: Metadata = { title: "Process option 2: The tide line" };

export default function Page() {
  const l = lines.find((x) => x.slug === "oysters")!;
  return (
    <>
      <OptionBar index={1} />
      <TideLine steps={l.steps} intro={l.processIntro} />
      <OptionBar index={1} foot />
    </>
  );
}
