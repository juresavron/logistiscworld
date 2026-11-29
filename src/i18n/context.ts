import { createContext, useContext } from "react";
import { defaultSettings } from "./editions";
export const EditionContext = createContext(defaultSettings);
export const useEdition = () => useContext(EditionContext);
