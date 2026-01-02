import React from "react";
import { Link as RouterLink } from "react-router-dom";

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>((props, ref) => {
  const { href, children, ...rest } = props;
  if (!href.startsWith("/")) {
    return (
      <a href={href} ref={ref} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <RouterLink to={href} ref={ref} {...rest}>
      {children}
    </RouterLink>
  );
});

Link.displayName = "Link";

export default Link;

