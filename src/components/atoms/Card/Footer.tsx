import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactElement,
} from "react";
import { twMerge } from "tailwind-merge";

import { useCardContext } from "./Context";

export type PolymorphicFooterProps<E extends ElementType = "div"> = {
  as?: E;
} & Omit<ComponentPropsWithoutRef<E>, "as">;

function Footer<E extends ElementType = "div">({
  className,
  children,
  as,
  ...rest
}: PolymorphicFooterProps<E>): ReactElement {
  useCardContext("Footer");

  const As = as ?? "div";
  return (
    <As
      className={twMerge("p-4 leading-relaxed text-gray-700", className)}
      {...rest}
    >
      {children}
    </As>
  );
}

Footer.displayName = "Card.Footer";
export default Footer;
