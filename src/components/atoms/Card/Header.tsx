import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

function Header({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<"header">) {
  return (
    <header
      className={twMerge("flex items-center justify-center p-2", className)}
      {...rest}
    >
      {children}
    </header>
  );
}

Header.displayName = "Card.Header";

export default Header;
