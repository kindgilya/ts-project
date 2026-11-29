import React from "react";
import styles from "./input.module.scss";
import cn from "classnames";

type TUse = "primary" | "secondary";

type TInput = {
  use?: TUse;
  handler?: (text: string) => void;
} & React.InputHTMLAttributes<HTMLInputElement>;

const Input = ({
  type = "text",
  use,
  className,
  handler,
  onChange,
  ...props
}: TInput) => {
  return (
    <input
      type={type}
      {...props}
      className={cn(styles.input, styles[`input_${use}`], className)}
      onChange={(event) => {
        handler?.(event.target.value);
        onChange?.(event);
      }}
    />
  );
};

export default Input;
