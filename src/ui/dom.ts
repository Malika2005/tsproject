export function getRequiredElement<T extends Element>(
  selector: string,
  parent: ParentNode = document
): T {
  const element = parent.querySelector<T>(selector);

  if (element === null) {
    throw new Error(`Element "${selector}" was not found.`);
  }

  return element;
}

export interface CreateElementOptions {
  id?: string;
  className?: string;
  text?: string;
}

export function createElement<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  options: CreateElementOptions = {}
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tagName);

  if (options.id !== undefined) {
    element.id = options.id;
  }

  if (options.className !== undefined) {
    element.className = options.className;
  }

  if (options.text !== undefined) {
    element.textContent = options.text;
  }

  return element;
}

export function removeChildren(element: Element): void {
  while (element.firstChild !== null) {
    element.removeChild(element.firstChild);
  }
}