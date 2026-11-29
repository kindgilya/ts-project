import React from "react";
import styles from "./button.module.scss";
import cn from "classnames";

type TUse = "primary" | "secondary"; //union

// type TButton = {
//   children: React.ReactNode;
//   use: TUse;
// };

// interface IButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
//   children: React.ReactNode;
//   use: TUse;
// }

type TButton = {
  children: React.ReactNode;
  use: TUse;
  handler: () => void;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

/* 

div span p i h header footer aside main article section -> HTMLAttributes

input -> InputHTMLAttributes

*/

// const Button: FC<TButton> = ({ use, children }) => {
//   return (
//     <button className={cn(styles.btn, styles[`btn_${use}`])}>{children}</button>
//   );
// };

const Button = ({ use, children, handler, className, ...props }: TButton) => {
  return (
    <button
      className={cn(styles.btn, styles[`btn_${use}`], className)}
      {...props}
      onClick={handler}
    >
      {children}
    </button>
  );
};

export default Button;

{
  /* <div className="card">
  <div className="card__btn">
    <Button></Button>
  </div>
</div>; */
}
