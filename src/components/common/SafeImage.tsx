import Image, { ImageProps } from "next/image";

function normalizeUrl(u: unknown) {
  if (u == null) return "";
  let s = String(u).trim();

  s = s.replace(/^\{\s*"?/, "").replace(/"?\}\s*$/, "");

  return s;
}

export default function SafeImage(props: ImageProps) {
  const { src, alt, ...rest } = props;
  const clean = normalizeUrl(src);
  return <Image src={clean} alt={alt} {...rest} />;
}
