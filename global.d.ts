import "react";

declare module "react" {
  interface SVGAttributes<T> {
    hidden?: boolean;
  }
}
