import '@angular/compiler';
import { provideZonelessChangeDetection, type Provider, type Type } from '@angular/core';
import { bootstrapApplication, type BootstrapContext } from '@angular/platform-browser';
import { provideServerRendering, renderApplication } from '@angular/platform-server';

/** Renders on the server and returns the HTML inside <test-root> */
export const render = async (component: Type<unknown>, providers: Provider[] = []): Promise<string> => {
  const html = await renderApplication(
    (context: BootstrapContext) =>
      bootstrapApplication(component, { providers: [provideServerRendering(), provideZonelessChangeDetection(), ...providers] }, context),
    { document: '<test-root></test-root>', url: '/' },
  );
  return html.match(/<test-root[^>]*>([\s\S]*)<\/test-root>/)?.[1] ?? '';
};
