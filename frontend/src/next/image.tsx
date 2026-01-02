import React from "react";

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
};

const Image = React.forwardRef<HTMLImageElement, ImageProps>((props, ref) => {
  const { src, alt, fill, style, ...rest } = props;
  const finalStyle = fill
    ? { width: "100%", height: "100%", objectFit: "cover", ...style }
    : style;
  return (
    <img
      ref={ref}
      src={typeof src === "string" ? src : src?.toString()}
      alt={alt ?? ""}
      style={finalStyle}
      {...rest}
    />
  );
});

Image.displayName = "Image";

export default Image;

