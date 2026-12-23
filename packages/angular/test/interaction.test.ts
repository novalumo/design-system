// @vitest-environment jsdom
// Load the JIT compiler before anything else, to run the partially compiled @angular/common
import '@angular/compiler';
import { Component, provideZonelessChangeDetection, signal, type ApplicationRef } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { afterEach, describe, expect, it } from 'vitest';
import { NvAvatar, NvDialog, NvField, NvInput, NvItem, NvSwitch, NvTabs, NvTagInput } from '../src/index.ts';

let app: ApplicationRef | undefined;
const mount = async (component: Parameters<typeof bootstrapApplication>[0]) => {
  document.body.innerHTML = '<test-root></test-root>';
  app = await bootstrapApplication(component, { providers: [provideZonelessChangeDetection()] });
  await app.whenStable();
  return app;
};

afterEach(() => {
  app?.destroy();
  app = undefined;
});

@Component({
  selector: 'test-root',
  imports: [NvSwitch],
  template: `<button nvSwitch aria-label="通知" [(checked)]="on"></button><button nvSwitch aria-label="停止" disabled></button>`,
})
class SwitchPage {
  readonly on = signal(false);
}

@Component({
  selector: 'test-root',
  imports: [NvTabs],
  template: `<div nvTabs label="期間" [items]="items" [(value)]="range"></div>`,
})
class TabsPage {
  readonly items = [
    { value: 'd', label: '日' },
    { value: 'w', label: '週', disabled: true },
    { value: 'm', label: '月' },
  ];
  readonly range = signal('d');
}

@Component({
  selector: 'test-root',
  imports: [NvField, NvInput],
  template: `<div nvField label="名前" [error]="error()"><input nvInput /></div>`,
})
class FieldPage {
  readonly error = signal<string | undefined>(undefined);
}

@Component({
  selector: 'test-root',
  imports: [NvDialog],
  template: `<dialog nvDialog heading="確認" [(open)]="open">本文</dialog>`,
})
class DialogPage {
  readonly open = signal(false);
}

@Component({
  selector: 'test-root',
  imports: [NvAvatar, NvDialog, NvInput, NvItem, NvTagInput],
  template: `<dialog nvDialog heading="Log" [(open)]="open" closable [busy]="busy()">text</dialog>
    <li nvItem heading="Stretch" pressable (press)="pressed.set(pressed() + 1)"></li>
    <span nvAvatar src="/gone.png" avatarName="noba"></span>
    <div nvTagInput [(value)]="tags" [normalize]="lower" (pending)="pending.set($event)"><input nvInput aria-label="Tags" /></div>`,
})
class AppPage {
  readonly open = signal(true);
  readonly busy = signal(true);
  readonly pressed = signal(0);
  readonly tags = signal<string[]>([]);
  readonly pending = signal('');
  readonly lower = (tags: readonly string[]) => tags.map((t) => t.toLowerCase());
}

describe('Angular の部品の操作', () => {
  it('スイッチを押すと checked が変わり、押せないものは変わらない', async () => {
    const a = await mount(SwitchPage);
    const [on, off] = document.querySelectorAll<HTMLButtonElement>('.nv-switch');
    on!.click();
    await a.whenStable();
    expect(on!.getAttribute('aria-checked')).toBe('true');
    expect(a.components[0]!.instance).toBeInstanceOf(SwitchPage);
    expect((a.components[0]!.instance as SwitchPage).on()).toBe(true);
    off!.click();
    await a.whenStable();
    expect(off!.getAttribute('aria-checked')).toBe('false');
  });

  it('タブは End キーで最後を選び、押せないタブは選ばない', async () => {
    const a = await mount(TabsPage);
    const tabs = document.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await a.whenStable();
    expect(tabs[2]!.getAttribute('aria-selected')).toBe('true');
    expect(tabs[2]!.tabIndex).toBe(0);
    expect((a.components[0]!.instance as TabsPage).range()).toBe('m');
    tabs[1]!.click();
    await a.whenStable();
    expect(tabs[2]!.getAttribute('aria-selected')).toBe('true');
  });

  it('入力欄に id がなければ作り、ラベルとエラーをつなぐ', async () => {
    const a = await mount(FieldPage);
    const input = document.querySelector('input')!;
    const label = document.querySelector('label')!;
    expect(input.id).not.toBe('');
    expect(label.htmlFor).toBe(input.id);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
    (a.components[0]!.instance as FieldPage).error.set('入力してください');
    await a.whenStable();
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe(`${input.id}-error`);
  });

  it('ダイアログは open に合わせて開き、閉じると open が false に戻る', async () => {
    HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
      this.setAttribute('open', '');
    };
    HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    };
    const a = await mount(DialogPage);
    const page = a.components[0]!.instance as DialogPage;
    const dialog = document.querySelector('dialog')!;
    page.open.set(true);
    await a.whenStable();
    expect(dialog.open).toBe(true);
    dialog.close();
    await a.whenStable();
    expect(page.open()).toBe(false);
  });

  it('Closable dialog, pressable item, avatar fallback and tag input options', async () => {
    HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
      this.setAttribute('open', '');
    };
    const a = await mount(AppPage);
    const page = a.components[0]!.instance as AppPage;
    const close = document.querySelector<HTMLButtonElement>('.nv-dialog__close')!;
    expect(close.disabled).toBe(true);
    page.busy.set(false);
    await a.whenStable();
    close.click();
    expect(page.open()).toBe(false);

    document.querySelector<HTMLButtonElement>('button.nv-item__link')!.click();
    expect(page.pressed()).toBe(1);

    document.querySelector('.nv-avatar img')?.dispatchEvent(new Event('error'));
    await a.whenStable();
    expect(document.querySelector('.nv-avatar')!.textContent).toBe('N');

    const input = document.querySelector<HTMLInputElement>('.nv-taginput input')!;
    input.value = 'React';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(page.pending()).toBe('React');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    expect(page.tags()).toEqual(['react']);
  });
});
