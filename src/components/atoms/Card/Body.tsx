import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

function Body({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<"section">) {
  return (
    <section
      className={twMerge("flex flex-col justify-center p-2", className)}
      {...rest}
    >
      {children}
    </section>
  );
}

Body.displayName = "Card.Body";

export default Body;
