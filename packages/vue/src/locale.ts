import { defineComponent, inject, provide, type InjectionKey } from 'vue';
import { DEFAULT_LOCALE, getMessages, resolveLocale, type Locale, type Messages } from '@novalumo/ui-core';

/** Provide a locale tag (`en`, `ja`, `ja-JP`…) under this key, e.g. `app.provide(NV_LOCALE, 'ja')` */
export const NV_LOCALE: InjectionKey<string> = Symbol('nv-locale');

/** Sets the language of the default labels for the components below the calling component */
export const provideLocale = (locale: string) => provide(NV_LOCALE, resolveLocale(locale));

/** Sets the language of the default labels for every component inside (`en` or `ja`; other tags fall back to `en`) */
export const LocaleProvider = defineComponent({
  name: 'LocaleProvider',
  props: { locale: { type: String, required: true } },
  setup(props, { slots }) {
    provideLocale(props.locale);
    return () => slots.default?.();
  },
});

/** The current locale and its default labels */
export const useMessages = (): Messages & { locale: Locale } => {
  const locale = resolveLocale(inject(NV_LOCALE, DEFAULT_LOCALE));
  return { ...getMessages(locale), locale };
};
