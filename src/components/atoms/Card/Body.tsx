import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactElement,
} from "react";
import { twMerge } from "tailwind-merge";

import { useCardContext } from "./Context";

export type PolymorphicBodyProps<E extends ElementType = "section"> = {
  as?: E;
} & Omit<ComponentPropsWithoutRef<E>, "as">;

function Body<E extends ElementType = "section">({
  className,
  children,
  as,
  ...rest
}: PolymorphicBodyProps<E>): ReactElement {
  useCardContext("Body");

  const As = as ?? "section";
  return (
    <As
      className={twMerge("flex flex-col justify-center p-2", className)}
      {...rest}
    >
      {children}
    </As>
  );
}

Body.displayName = "Card.Body";

export default Body;
