const sampleWidth = 16;
const sampleHeight = 6;
/** En dessous de cette luminance (0 à 255), « Menu » passe en blanc. */
const darkBackground = 95;

type Drawable = HTMLImageElement | HTMLVideoElement;

function drawElement(
  context: CanvasRenderingContext2D,
  element: Element,
  area: DOMRect,
) {
  const background = getComputedStyle(element).backgroundColor;
  context.fillStyle = background;
  context.fillRect(0, 0, sampleWidth, sampleHeight);

  let source: Drawable;
  let width: number;
  let height: number;
  if (element instanceof HTMLImageElement) {
    source = element;
    width = element.naturalWidth;
    height = element.naturalHeight;
  } else if (element instanceof HTMLVideoElement && element.readyState >= 2) {
    source = element;
    width = element.videoWidth;
    height = element.videoHeight;
  } else return;
  if (!width || !height) return;

  const box = element.getBoundingClientRect();
  const fit = getComputedStyle(element).objectFit;
  let scaleX = box.width / width;
  let scaleY = box.height / height;
  if (fit === 'cover') scaleX = scaleY = Math.max(scaleX, scaleY);
  if (fit === 'contain') scaleX = scaleY = Math.min(scaleX, scaleY);
  const left = box.left + (box.width - width * scaleX) / 2;
  const top = box.top + (box.height - height * scaleY) / 2;
  context.drawImage(
    source,
    ((left - area.left) / area.width) * sampleWidth,
    ((top - area.top) / area.height) * sampleHeight,
    ((width * scaleX) / area.width) * sampleWidth,
    ((height * scaleY) / area.height) * sampleHeight,
  );
}

/** Garde « Menu » lisible sans fond : noir sur clair, blanc sur sombre. */
export function matchMenuToBackground(menu: HTMLElement, label: HTMLElement) {
  const canvas = document.createElement('canvas');
  canvas.width = sampleWidth;
  canvas.height = sampleHeight;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return;

  const update = () => {
    const area = label.getBoundingClientRect();
    if (!area.width) return;
    const layers = document
      .elementsFromPoint(area.left + area.width / 2, area.top + area.height / 2)
      .filter((element) => !menu.contains(element));
    context.fillStyle = '#fff';
    context.fillRect(0, 0, sampleWidth, sampleHeight);
    try {
      for (const element of layers.reverse())
        drawElement(context, element, area);
      const { data } = context.getImageData(0, 0, sampleWidth, sampleHeight);
      let total = 0;
      for (let index = 0; index < data.length; index += 4)
        total +=
          0.2126 * data[index]! +
          0.7152 * data[index + 1]! +
          0.0722 * data[index + 2]!;
      const luminance = total / (data.length / 4);
      menu.dataset.tone = luminance < darkBackground ? 'light' : 'dark';
    } catch {
      delete menu.dataset.tone;
    }
  };

  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      update();
    });
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  document.addEventListener('load', schedule, true);
  document.addEventListener('loadeddata', schedule, true);
  // Une vidéo ou un carrousel peut changer sous le menu sans défilement.
  setInterval(() => {
    if (!document.hidden) schedule();
  }, 1000);
  update();
}
