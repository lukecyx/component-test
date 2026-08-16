import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactElement,
} from "react";
import { twMerge } from "tailwind-merge";

import Body from "./Body";
import Footer from "./Footer";
import Header from "./Header";
import { CardContext } from "./Context";

export type PolymorphicCardProps<E extends ElementType = "div"> = {
  as?: E;
} & Omit<ComponentPropsWithoutRef<E>, "as">;

function Card<E extends ElementType = "div">({
  className,
  children,
  as,
  ...rest
}: PolymorphicCardProps<E>): ReactElement {
  const As = as ?? "div";

  return (
    <CardContext.Provider value={true}>
      <As className={twMerge("w-full rounded shadow-lg", className)} {...rest}>
        {children}
      </As>
    </CardContext.Provider>
  );
}

Card.displayName = "Card";
Card.Header = Header;
Card.Body = Body;
Card.Footer = Footer;

export default Card;
