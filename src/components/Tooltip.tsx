import React, { type ReactNode } from "react";
import styles from "./Tooltip.module.scss";

interface TooltipProps {
  text: string;
  children: ReactNode;
  position?: "top" | "bottom";
}

export const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  return (
    <div data-tooltip={text} aria-label={text} className={styles.tooltip}>
      {children}
    </div>
  );
};
