import React from "react";

const Overline = ({ children }: { children: React.ReactNode }) => (
  <span style={{ textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: "0.1em" }}>
    {children}
  </span>
);

export default Overline;
