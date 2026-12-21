const resetAfter = 2_000;

export function bindCopyButtons(root: ParentNode = document): void {
  for (const button of root.querySelectorAll<HTMLButtonElement>("[data-copy-command]")) {
    button.addEventListener("click", async () => {
      const { copyCommand, copyLabel, copiedLabel } = button.dataset;
      const text = button.querySelector<HTMLElement>("[data-copy-text]");
      if (!copyCommand || !copyLabel || !copiedLabel || !text) {
        return;
      }
      await navigator.clipboard.writeText(copyCommand);
      button.setAttribute("aria-label", copiedLabel);
      text.textContent = copiedLabel;
      window.setTimeout(() => {
        button.setAttribute("aria-label", copyLabel);
        text.textContent = copyLabel;
      }, resetAfter);
    });
  }
}
