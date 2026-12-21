// Accessible EchoPath screenshot galleries.
// - Device and iPhone Duo position pickers are toggle buttons (aria-pressed).
// - Only the selected panel is shown, so other devices' screenshots are not downloaded.
// - Changes are announced through a polite live region.
// - "Enlarge" opens a modal <dialog>; Escape, Close or clicking outside closes it,
//   and focus returns to the button that opened it.
// Without JavaScript, every panel is shown (see the <noscript> style in the page head).

(() => {
  const plural = (n) => `${n} screenshot${n === 1 ? '' : 's'}`;

  function announce(status, message) {
    if (!status) return;
    status.textContent = '';
    window.setTimeout(() => { status.textContent = message; }, 120);
  }

  function setPressed(buttons, attr, value) {
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset[attr] === value)));
  }

  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const status = gallery.querySelector('[data-gallery-status]');
    const deviceButtons = [...gallery.querySelectorAll('[data-device-button]')];
    const panels = [...gallery.querySelectorAll('[data-device-panel]')];

    gallery.querySelectorAll('.device-picker').forEach((picker) => { picker.hidden = false; });

    function visibleMessage(panel) {
      const config = panel.querySelector('[data-config-panel]:not([hidden])');
      const scope = config || panel;
      const count = scope.querySelectorAll('.shot').length;
      const where = config ? `${panel.dataset.deviceName}, ${config.dataset.configName}` : panel.dataset.deviceName;
      return `Showing ${plural(count)} for ${where}.`;
    }

    deviceButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const id = button.dataset.deviceButton;
        panels.forEach((panel) => { panel.hidden = panel.dataset.devicePanel !== id; });
        setPressed(deviceButtons, 'deviceButton', id);
        const panel = panels.find((p) => p.dataset.devicePanel === id);
        if (panel) announce(status, visibleMessage(panel));
      });
    });

    panels.forEach((panel) => {
      const configButtons = [...panel.querySelectorAll('[data-config-button]')];
      const configPanels = [...panel.querySelectorAll('[data-config-panel]')];
      configButtons.forEach((button) => {
        button.addEventListener('click', () => {
          const id = button.dataset.configButton;
          configPanels.forEach((cp) => { cp.hidden = cp.dataset.configPanel !== id; });
          setPressed(configButtons, 'configButton', id);
          announce(status, visibleMessage(panel));
        });
      });
    });
  });

  // Enlarged screenshot viewer.
  const dialog = document.querySelector('.shot-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const title = dialog.querySelector('#shot-dialog-title');
  const source = dialog.querySelector('source');
  const image = dialog.querySelector('img');
  const description = dialog.querySelector('.shot-dialog-desc');
  let opener = null;

  function openShot(figure, trigger) {
    const thumb = figure.querySelector('img');
    const large = figure.dataset.large;
    title.textContent = figure.dataset.title;
    image.removeAttribute('src');
    image.width = Number(figure.dataset.largeW);
    image.height = Number(figure.dataset.largeH);
    image.alt = thumb ? thumb.alt : '';
    source.srcset = `${large}.avif`;
    image.src = `${large}.jpg`;
    description.textContent = figure.querySelector('.shot-details p')?.textContent || '';
    opener = trigger;
    document.body.classList.add('dialog-open');
    dialog.showModal();
  }

  document.querySelectorAll('.shot').forEach((figure) => {
    const button = figure.querySelector('.shot-enlarge');
    if (!button) return;
    button.hidden = false;
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => openShot(figure, button));
    // Mouse and touch users can also click the picture itself; keyboard and
    // screen reader users use the Enlarge button, so the image is not a second tab stop.
    figure.querySelector('img')?.addEventListener('click', () => openShot(figure, button));
  });

  dialog.querySelector('.shot-dialog-close')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    if (opener && typeof opener.focus === 'function') opener.focus();
  });
})();
