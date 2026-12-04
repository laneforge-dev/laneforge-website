for (const button of document.querySelectorAll<HTMLButtonElement>("[data-copy-command]")) {
  button.addEventListener("click", async () => {
    const command = button.dataset.copyCommand;
    const copyLabel = button.dataset.copyLabel;
    const copiedLabel = button.dataset.copiedLabel;
    const text = button.querySelector<HTMLElement>("[data-copy-text]");

    if (!command || !copyLabel || !copiedLabel || !text) return;

    await navigator.clipboard.writeText(command);
    button.setAttribute("aria-label", copiedLabel);
    text.textContent = copiedLabel;

    window.setTimeout(() => {
      button.setAttribute("aria-label", copyLabel);
      text.textContent = copyLabel;
    }, 2_000);
  });
}
