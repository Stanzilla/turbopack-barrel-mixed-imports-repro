import React from "react";

const Text = ({
  weight = "normal",
  children,
}: {
  weight?: "normal" | "bold";
  children: React.ReactNode;
}) => <span style={{ fontWeight: weight }}>{children}</span>;

export default Text;
