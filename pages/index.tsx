import { useState } from "react";
import { Heading, Text } from "@my-org/ui/typography"; // barrel imports — these work
import { LazyContent } from "../components/LazyContent";

// This page uses barrel imports for Heading and Text (works fine).
// LazyContent uses a DIRECT import for Overline (may crash).
//
// The bug: Turbopack's barrel optimization creates separate module entries
// for barrel vs direct imports of the same component. When the direct import's
// module ends up in a different chunk, it can be undefined at render time.

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <Heading>Turbopack Barrel Optimization Bug Repro</Heading>
      <Text>
        Click the button below to lazily render a component that imports
        Overline via a direct sub-path instead of the barrel.
      </Text>

      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{ margin: "1rem 0", padding: "0.5rem 1rem", cursor: "pointer" }}
      >
        {isOpen ? "Close" : "Open"} Schedule
      </button>

      {/* Conditional render — simulates an accordion/lazy section */}
      {isOpen && (
        <LazyContent items={["Round 1", "Round 2", "Round 3", "Round 4", "Round 5"]} />
      )}
    </div>
  );
}
