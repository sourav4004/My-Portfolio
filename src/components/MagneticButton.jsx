import { useRef } from "react";

export default function MagneticButton({
  children,
  className = "",
  onClick,
  as: Component = "button",
  href,
  ...props
}) {
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const handleMouseLeave = () => {
    const button = buttonRef.current;
    if (!button) return;
    button.style.transform = "translate(0px, 0px)";
  };

  const sharedProps = {
    ref: buttonRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    className: `transition-transform duration-200 ${className}`,
    ...props,
  };

  if (Component === "a" || href) {
    return (
      <a ref={buttonRef} href={href} {...sharedProps}>
        {children}
      </a>
    );
  }

  return <button ref={buttonRef} {...sharedProps}>{children}</button>;
}
