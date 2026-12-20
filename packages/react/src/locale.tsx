'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { DEFAULT_LOCALE, getMessages, resolveLocale, type Locale, type Messages } from '@novalumo/ui-core';

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export type LocaleProviderProps = { locale: string; children?: ReactNode };

/** Sets the language of the default labels for every component inside (`en` or `ja`; other tags fall back to `en`) */
export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  return <LocaleContext value={resolveLocale(locale)}>{children}</LocaleContext>;
}

/** The current locale and its default labels */
export const useMessages = (): Messages & { locale: Locale } => {
  const locale = useContext(LocaleContext);
  return { ...getMessages(locale), locale };
};
