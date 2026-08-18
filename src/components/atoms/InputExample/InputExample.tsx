import { useId, type ComponentPropsWithRef } from "react";
import { twMerge } from "tailwind-merge";

type AccessibleName =
  | { "aria-label": string; "aria-labelledby"?: never }
  | { "aria-labelledby": string; "aria-label"?: never };

export type DisabledState =
  | { disabled?: false; disabledReason?: never }
  | { disabled: true; disabledReason: string };

type InputExampleOwnProps = {
  invalid?: boolean;
  size?: "sm" | "md" | "lg";
};

// ComponentPropsWithRef (not WithoutRef) because ref is accepted as a plain
// prop here — React 19 function components don't need forwardRef, and
// forwardRef's separate ref parameter would leave `ref` absent from this
// type despite the component actually using one.
export type InputExampleProps = Omit<ComponentPropsWithRef<"input">, "size"> &
  InputExampleOwnProps &
  AccessibleName &
  DisabledState;

const sizeClasses = {
  sm: "h-9 px-2 text-sm",
  md: "h-12 px-3 text-base",
  lg: "h-14 px-4 text-lg",
};

function InputExample({
  invalid,
  readOnly,
  disabled,
  disabledReason,
  size = "md",
  className,
  "aria-describedby": ariaDescribedby,
  name,
  ref,
  ...rest
}: InputExampleProps) {
  // Disabled always wins over invalid: a field the user can't edit can't
  // meaningfully be "invalid" in front of them, so both the error ring and
  // aria-invalid are suppressed together rather than left for every
  // molecule to remember to check.
  const showInvalid = invalid && !disabled;
  const disabledReasonId = useId();

  return (
    <>
      <span className="sr-only" id={disabledReasonId}>
        {disabledReason}
      </span>

      <input
        ref={ref}
        name={disabled ? undefined : name}
        readOnly={disabled || readOnly}
        aria-invalid={showInvalid || undefined}
        aria-describedby={
          [ariaDescribedby, disabled && disabledReasonId].filter(Boolean).join(" ") || undefined
        }
        aria-readonly={readOnly || disabled || undefined}
        aria-disabled={disabled || undefined}
        className={twMerge(
          "rounded-lg border bg-white text-gray-900 focus-ring placeholder:text-gray-400",
          "autofill:bg-white autofill:text-gray-900",
          sizeClasses[size],
          showInvalid ? "border-red-500 focus-visible:ring-red-600" : "border-gray-400",
          disabled && "cursor-not-allowed border-gray-300 bg-gray-100 text-gray-400",
          readOnly && !disabled && "bg-gray-50",
          className,
        )}
        {...rest}
      />
    </>
  );
}

InputExample.displayName = "InputExample";

export default InputExample;

type InputExampleNoDisableOwnProps = {
  invalid?: boolean;
  size?: "sm" | "md" | "lg";
};

export type InputExampleNoDisableProps = Omit<ComponentPropsWithRef<"input">, "size"> &
  InputExampleNoDisableOwnProps &
  AccessibleName;

// No knowledge of "disabled" at all. Native `disabled` still flows through
// via {...rest} for a caller who wants it for free, but this atom makes no
// decision about native-vs-soft-disable, invalid-suppression-when-disabled,
// or disabled styling — deciding how (or whether) to disable a field is
// pushed entirely to whichever molecule composes this.
function InputExampleNoDisable({
  invalid,
  readOnly,
  size = "md",
  className,
  ref,
  ...rest
}: InputExampleNoDisableProps) {
  return (
    <input
      ref={ref}
      readOnly={readOnly}
      aria-invalid={invalid || undefined}
      className={twMerge(
        "rounded-lg border bg-white text-gray-900 focus-ring placeholder:text-gray-400",
        "autofill:bg-white autofill:text-gray-900",
        sizeClasses[size],
        invalid ? "border-red-500 focus-visible:ring-red-600" : "border-gray-400",
        readOnly && "bg-gray-50",
        className,
      )}
      {...rest}
    />
  );
}

InputExampleNoDisable.displayName = "InputExampleNoDisable";

export { InputExampleNoDisable };
