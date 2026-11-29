import { createElement, useContext, type ElementType, type ReactNode } from "react";
import { jsx as reactJsx, jsxs as reactJsxs, Fragment } from "react/jsx-runtime";
import { EditionContext } from "./context";
import { translate, type Messages } from "./editions";
export { Fragment };
export type { JSX } from "react";

// Translate at render time on both server and client, within this request's
// provider. No global locale, post-hydration DOM changes, or external runtime API.
function translatedChildren(children: ReactNode, messages: Messages): ReactNode {
  if (typeof children === "string") return translate(children, messages);
  return Array.isArray(children) ? children.map(child => translatedChildren(child, messages)) : children;
}
function LocalizedElement({ tag, ...attributes }: { tag: ElementType; [key: string]: unknown }) {
  const { messages } = useContext(EditionContext);
  const props = { ...attributes };
  if (!props.dangerouslySetInnerHTML) props.children = translatedChildren(props.children as ReactNode, messages);
  for (const name of ["alt", "title", "placeholder", "aria-label"]) {
    if (typeof props[name] === "string") props[name] = translate(props[name], messages);
  }
  return reactJsx(tag, props);
}
const unmodifiedTags = new Set(["html", "head", "body", "script", "style", "link", "meta"]);
function needsTranslation(type: ElementType, props: unknown): boolean {
  if (typeof type === "string") return !unmodifiedTags.has(type);
  const attributes = props as Record<string, unknown> | undefined;
  const hasText = (children: unknown): boolean => typeof children === "string" || (Array.isArray(children) && children.some(hasText));
  // Router Links and other imported components eventually render their own host
  // elements. Translate their text children here without changing routing props.
  return Boolean(attributes && (hasText(attributes.children) || ["alt", "title", "placeholder", "aria-label"].some(name => typeof attributes[name] === "string")));
}
export const jsx: typeof reactJsx = (type, props, key) => needsTranslation(type, props)
  ? reactJsx(LocalizedElement, { ...(props as Record<string, unknown>), tag: type }, key)
  : reactJsx(type, props, key);
export const jsxs: typeof reactJsxs = (type, props, key) => needsTranslation(type, props)
  ? reactJsxs(LocalizedElement, { ...(props as Record<string, unknown>), tag: type }, key)
  : reactJsxs(type, props, key);
