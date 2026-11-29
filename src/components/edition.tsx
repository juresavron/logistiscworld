import { createContext, useContext, useMemo, type ReactNode } from "react";
import { liveEnglishEdition, type SiteEdition } from "../domain/editions";
import { translate, type TranslationValues } from "../domain/i18n";

const EditionContext = createContext<SiteEdition>(liveEnglishEdition);

export function EditionProvider({ edition, children }: { edition: SiteEdition; children: ReactNode }) {
  return <EditionContext.Provider value={edition}>{children}</EditionContext.Provider>;
}

export function useEdition() {
  const edition = useContext(EditionContext);
  return useMemo(() => ({
    edition,
    locale: edition.locale,
    t: (message: string, values?: TranslationValues) => translate(edition.locale, message, values),
  }), [edition]);
}
