for (const block of document.querySelectorAll('.command-block')) {
  const button = block.querySelector('button');
  const code = block.querySelector('code');
  let reset;

  button.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Copied';
    } catch {
      // Keep manual copy available when clipboard access is blocked.
      window.getSelection().selectAllChildren(code);
      button.textContent = 'Copy manually';
    }
    reset = setTimeout(() => { button.textContent = 'Copy'; }, 2500);
  });
  button.hidden = false;
}
