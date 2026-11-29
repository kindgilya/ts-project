import React from "react";
import styles from "./label.module.scss";
import cn from "classnames";

type TLabel = {
  required?: boolean;
  children: React.ReactNode;
} & React.LabelHTMLAttributes<HTMLLabelElement>;

const Label = ({ required, children, className, ...props }: TLabel) => {
  return (
    <label
      {...props}
      className={cn(
        styles.label,
        { [styles.label_required]: required },
        className,
      )}
    >
      {children}
    </label>
  );
};

export default Label;
