import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Projects } from "@/components/sections/Projects";

const Capabilities = dynamic(() =>
  import("@/components/sections/Capabilities").then((m) => m.Capabilities)
);
const Journey = dynamic(() =>
  import("@/components/sections/Journey").then((m) => m.Journey)
);
const Credentials = dynamic(() =>
  import("@/components/sections/Credentials").then((m) => m.Credentials)
);
const Connect = dynamic(() =>
  import("@/components/sections/Connect").then((m) => m.Connect)
);

export default function Home() {
  return (
    <>
      {/* Scene I: The Prologue (Screen-Sized Light Gray Studio) */}
      <Hero />

      {/* Scene II: The Manifesto (Screen-Sized Solid Dark Black Canvas) */}
      <Manifesto />

      {/* Scene III: The Gallery of Works (Horizontal Studio Exhibition) */}
      <Projects />

      {/* Scene IV: Disciplines & Technical Depth (Sculpted White Porcelain & Interactive Artifacts) */}
      <Capabilities />

      {/* Scene V: The Journey (Illuminated Spinal Datum & Bento Chassis) */}
      <Journey />

      {/* Scene VI: The Credential Chamber (Collective Miniature Cards Mosaic & Inspection Stage) */}
      <Credentials />

      {/* Scene VII: The Epilogue */}
      <Connect />
    </>
  );
}
