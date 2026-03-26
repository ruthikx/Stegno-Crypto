export const embedLSB = (pixels, payload) => {
  const bits = payload
    .split("")
    .map(c => c.charCodeAt(0).toString(2).padStart(8, "0"))
    .join("");

  let bitIndex = 0;
  for (let i = 0; i < pixels.length && bitIndex < bits.length; i++) {
    pixels[i] = (pixels[i] & 254) | Number(bits[bitIndex]);
    bitIndex++;
  }
  return pixels;
};

export const extractLSB = (pixels) => {
  let bits = "";
  for (let i = 0; i < pixels.length; i++) {
    bits += (pixels[i] & 1);
  }

  let text = "";
  for (let i = 0; i < bits.length; i += 8) {
    text += String.fromCharCode(parseInt(bits.slice(i, i + 8), 2));
  }
  return text;
};
