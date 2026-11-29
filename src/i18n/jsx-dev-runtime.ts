export { Fragment } from "./jsx-runtime";
export type { JSX } from "react";
import { jsx } from "./jsx-runtime";
export const jsxDEV = (type: Parameters<typeof jsx>[0], props: Parameters<typeof jsx>[1], key?: string) => jsx(type, props, key);
