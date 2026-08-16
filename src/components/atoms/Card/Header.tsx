import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactElement,
} from "react";
import { twMerge } from "tailwind-merge";

import { useCardContext } from "./Context";

type WithHeading = {
  title: string;
  headingLevel: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
};

type WithoutHeading = {
  title?: false;
  headingLevel?: never;
};

export type PolymorphicHeaderProps<E extends ElementType = "header"> = ({
  as?: E;
} & Omit<ComponentPropsWithoutRef<E>, "as">) &
  (WithHeading | WithoutHeading);

function Header<E extends ElementType = "header">({
  className,
  children,
  title,
  headingLevel: Heading = "h1",
  as,
  ...rest
}: PolymorphicHeaderProps<E>): ReactElement {
  useCardContext("Header");

  const As = as ?? "header";
  return (
    <As
      className={twMerge("flex items-center justify-center p-2", className)}
      {...rest}
    >
      {title && <Heading>{title}</Heading>}

      {children}
    </As>
  );
}

Header.displayName = "Card.Header";

export default Header;
