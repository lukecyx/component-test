import type { ComponentPropsWithoutRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";
import { useCardContext } from "./Context";

export interface ImageProps extends ComponentPropsWithoutRef<"img"> {
  src: string;
  alt: string;
}

function Image({ className, src, alt, ...rest }: ImageProps): ReactElement {
  useCardContext("Image");

  return (
    <img
      alt={alt}
      className={twMerge(
        "m-0 block h-48 w-full object-cover p-0 first:rounded-t last:rounded-b only:rounded",
        className,
      )}
      src={src}
      {...rest}
    />
  );
}

Image.displayName = "Card.Image";

export default Image;
