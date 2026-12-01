import type { Attachment } from 'svelte/attachments';

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return 'Copied';
  } catch {
    return 'Copy failed';
  }
}

// Markdown becomes plain HTML, so its copy buttons can't be components.
export const copyButtons: Attachment<HTMLElement> = (node) => {
  const timers = new Map<HTMLButtonElement, ReturnType<typeof setTimeout>>();

  async function onclick({ target }: MouseEvent) {
    const button = target instanceof Element && target.closest<HTMLButtonElement>('[data-copy]');
    if (!button) return;
    button.textContent = await copyText(button.dataset.copy ?? '');
    clearTimeout(timers.get(button));
    timers.set(button, setTimeout(() => (button.textContent = 'Copy'), 2000));
  }

  node.addEventListener('click', onclick);
  return () => {
    node.removeEventListener('click', onclick);
    for (const timer of timers.values()) clearTimeout(timer);
  };
};
