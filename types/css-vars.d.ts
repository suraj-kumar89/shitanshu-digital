import "react";

// Allow CSS custom properties (style={{ "--field": "..." }}) in JSX.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
