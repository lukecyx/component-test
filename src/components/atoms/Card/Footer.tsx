import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactElement,
} from "react";
import { twMerge } from "tailwind-merge";

export type PolymorphicFooterProps<E extends ElementType = "footer"> = {
  as?: E;
} & Omit<ComponentPropsWithoutRef<E>, "as">;

function Footer<E extends ElementType = "footer">({
  className,
  children,
  as,
  ...rest
}: PolymorphicFooterProps<E>): ReactElement {
  const As = as ?? "footer";
  return (
    <As className={twMerge("p-2", className)} {...rest}>
      {children}
    </As>
  );
}

Footer.displayName = "Card.Footer";
export default Footer;
