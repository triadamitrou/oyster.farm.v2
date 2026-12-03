import type { Metadata } from "next";
import OptionBar from "@/components/process/OptionBar";
import CardStack from "@/components/process/CardStack";
import { lines } from "@/lib/site";

export const metadata: Metadata = { title: "Process option 3: The stack of cards" };

export default function Page() {
  const l = lines.find((x) => x.slug === "oysters")!;
  return (
    <>
      <OptionBar index={2} />
      <CardStack steps={l.steps} intro={l.processIntro} />
      <OptionBar index={2} foot />
    </>
  );
}
