import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

import Body from "./Body";
import Footer from "./Footer";
import Header from "./Header";

function Card({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div className={twMerge("w-full rounded shadow-lg", className)} {...rest}>
      {children}
    </div>
  );
}

Card.displayName = "Card";
Card.Header = Header;
Card.Body = Body;
Card.Footer = Footer;

export default Card;
