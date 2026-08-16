import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

function Footer({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<"footer">) {
  return (
    <footer className={twMerge("p-2", className)} {...rest}>
      {children}
    </footer>
  );
}

Footer.displayName = "Card.Footer";
export default Footer;
