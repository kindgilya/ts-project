import React, { useState } from "react";
import styles from "./form.module.scss";
import cn from "classnames";

type TUse = "primary" | "secondary";

type TForm = {
  use?: TUse;
} & React.FormHTMLAttributes<HTMLFormElement>;

const Form = ({
  use = "primary",
  onSubmit,
  className,
  children,
  ...props
}: TForm) => {
  // const [formData, setFormData] = useState<TAuth & {prop: 'string'}>({login: '', password: '', prop: ''}); // idle load error
  // const first = useRef<HTMLInputElement>(null)

  return (
    <form
      {...props}
      className={cn(styles.form, styles[`form_${use}`], className)}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.(event);
      }}
    >
      {children}
    </form>
  );
};

export default Form;
