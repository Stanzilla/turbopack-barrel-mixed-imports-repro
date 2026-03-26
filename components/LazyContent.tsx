// This component mixes import styles for the same barrel:
// - Text is imported via the barrel (named import)
// - Overline is imported directly via sub-path (default import)
//
// When Turbopack's barrel optimization is active, these resolve to
// different module IDs. If they end up in different chunks, the direct
// import may be undefined when this component first renders.

import { Text } from "@my-org/ui/typography"; // barrel import
import Overline from "@my-org/ui/typography/Overline"; // direct import

export const LazyContent = ({ items }: { items: string[] }) => {
  return (
    <div>
      {items.map((item) => (
        <div key={item} style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
          <Overline>{item}</Overline>
          <Text weight="bold">Details for {item}</Text>
        </div>
      ))}
    </div>
  );
};
