import { CONTACT_CONFIG } from '../config/contactConfig';

/**
 * Loads an image from URL or Data URL for HTML5 Canvas rendering.
 */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Draws rounded rectangle path on Canvas 2D context.
 */
function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Draws an image with object-fit: cover inside a rounded rectangle.
 */
function drawCoverImage(ctx, img, x, y, w, h, r = 16) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, r);
  ctx.clip();

  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  let offsetX = x;
  let offsetY = y;

  if (imgRatio > boxRatio) {
    drawW = h * imgRatio;
    offsetX = x - (drawW - w) / 2;
  } else {
    drawH = w / imgRatio;
    offsetY = y - (drawH - h) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  ctx.restore();
}

/**
 * Wraps text neatly onto multiple lines within maxWidth.
 */
function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  if (!text) return y;
  const words = text.trim().split(/\s+/);
  let line = '';
  let lineCount = 0;
  let currentY = y;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount += 1;
      if (lineCount === maxLines) {
        ctx.fillText(`${line}...`, x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

/**
 * Generates a crisp PNG Blob of the customer's Visual Website Request Card
 * combining their chosen template preview image, color swatches, features,
 * project details, and optional uploaded reference image.
 */
export async function generateOrderSummaryCardBlob({
  formData,
  selectedTemplate,
  referenceImageUrl,
}) {
  const width = 1200;
  const height = referenceImageUrl ? 1040 : 880;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#F7F8F6';
  ctx.fillRect(0, 0, width, height);

  // Outer card
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, 36, 36, width - 72, height - 72, 28);
  ctx.fill();
  ctx.strokeStyle = '#E3E8E2';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header bar
  ctx.fillStyle = '#0E110F';
  drawRoundedRect(ctx, 64, 64, width - 128, 96, 18);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 30px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(CONTACT_CONFIG.brandName, 96, 114);

  ctx.fillStyle = '#4ADE80';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText(`${CONTACT_CONFIG.slogan}  •  PROJECT REQUEST CARD`, 96, 141);

  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  ctx.fillStyle = '#B8C4BA';
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(dateStr, width - 96, 120);
  ctx.textAlign = 'left';

  // Left Column: Selected Template Preview
  const leftX = 64;
  const topY = 192;
  const previewW = 520;
  const previewH = 310;

  ctx.fillStyle = '#6D766F';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText('SELECTED WEBSITE DESIGN', leftX, topY);

  if (selectedTemplate?.image) {
    try {
      const tplImg = await loadImage(selectedTemplate.image);
      drawCoverImage(ctx, tplImg, leftX, topY + 14, previewW, previewH, 16);
      ctx.strokeStyle = '#E3E8E2';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, leftX, topY + 14, previewW, previewH, 16);
      ctx.stroke();
    } catch {
      ctx.fillStyle = '#EEF3EE';
      drawRoundedRect(ctx, leftX, topY + 14, previewW, previewH, 16);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = '#EEF3EE';
    drawRoundedRect(ctx, leftX, topY + 14, previewW, previewH, 16);
    ctx.fill();
    ctx.fillStyle = '#2F5E41';
    ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Custom Design From Scratch', leftX + 36, topY + 175);
  }

  // Template caption
  ctx.fillStyle = '#0E110F';
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    selectedTemplate ? `${selectedTemplate.name} (${selectedTemplate.categoryLabel})` : 'Custom Website Design',
    leftX,
    topY + previewH + 50
  );

  // Chosen Colors below template
  const colorY = topY + previewH + 88;
  ctx.fillStyle = '#6D766F';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText('PREFERRED COLOR PALETTE', leftX, colorY);

  const palette = [
    { label: 'Background', hex: formData.colors.background },
    { label: 'Primary', hex: formData.colors.primary },
    { label: 'Accent', hex: formData.colors.accent },
  ];

  palette.forEach((swatch, idx) => {
    const sx = leftX + idx * 172;
    const sy = colorY + 16;
    ctx.fillStyle = '#F7F8F6';
    drawRoundedRect(ctx, sx, sy, 158, 62, 12);
    ctx.fill();
    ctx.strokeStyle = '#E3E8E2';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = swatch.hex;
    drawRoundedRect(ctx, sx + 12, sy + 13, 36, 36, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.12)';
    ctx.stroke();

    ctx.fillStyle = '#0E110F';
    ctx.font = '600 13px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(swatch.label, sx + 58, sy + 28);
    ctx.fillStyle = '#5F6962';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(swatch.hex.toUpperCase(), sx + 58, sy + 47);
  });

  // Right Column: Client & Project Details
  const rightX = 620;
  const rightW = width - rightX - 64;
  let ry = topY;

  ctx.fillStyle = '#6D766F';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText('CLIENT & BUSINESS DETAILS', rightX, ry);
  ry += 28;

  const infoRows = [
    ['Client Name', formData.name || '—'],
    ['Business Name', formData.businessName || '—'],
    ['Contact', formData.contact || '—'],
    ['Category', formData.category || '—'],
    ['Service Type', formData.serviceType || 'Custom Website'],
  ];

  infoRows.forEach(([label, value]) => {
    ctx.fillStyle = '#6D766F';
    ctx.font = '500 14px "Inter", system-ui, sans-serif';
    ctx.fillText(label, rightX, ry);
    ctx.fillStyle = '#0E110F';
    ctx.font = '600 17px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(value, rightX + 136, ry);
    ry += 34;
  });

  ry += 12;
  ctx.fillStyle = '#6D766F';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText('SELECTED FEATURES', rightX, ry);
  ry += 24;

  const featuresText =
    formData.features.length > 0 ? formData.features.join('  •  ') : 'Standard responsive website setup';
  ctx.fillStyle = '#244C34';
  ctx.font = '500 15px "Inter", system-ui, sans-serif';
  ry = drawWrappedText(ctx, featuresText, rightX, ry, rightW, 24, 4);

  ry += 16;
  ctx.fillStyle = '#6D766F';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText('PROJECT NOTES & MODIFICATIONS', rightX, ry);
  ry += 24;

  ctx.fillStyle = '#272E29';
  ctx.font = '400 15px "Inter", system-ui, sans-serif';
  drawWrappedText(
    ctx,
    formData.description || 'No additional notes provided.',
    rightX,
    ry,
    rightW,
    24,
    5
  );

  // Optional Uploaded Reference Image Row
  if (referenceImageUrl) {
    const refY = 700;
    ctx.fillStyle = '#F7F8F6';
    drawRoundedRect(ctx, leftX, refY, width - 128, 250, 18);
    ctx.fill();
    ctx.strokeStyle = '#E3E8E2';
    ctx.stroke();

    ctx.fillStyle = '#6D766F';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText('ATTACHED CLIENT INSPIRATION / REFERENCE IMAGE', leftX + 24, refY + 34);

    try {
      const refImg = await loadImage(referenceImageUrl);
      drawCoverImage(ctx, refImg, leftX + 24, refY + 50, 300, 176, 12);
    } catch {
      // ignore if unreadable
    }

    ctx.fillStyle = '#0E110F';
    ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Customer Inspiration Photo Included', leftX + 350, refY + 112);
    ctx.fillStyle = '#4B534D';
    ctx.font = '400 15px "Inter", system-ui, sans-serif';
    drawWrappedText(
      ctx,
      'Attached directly with this website request to guide styling, logo placement, or visual mood.',
      leftX + 350,
      refY + 144,
      width - 128 - 380,
      24,
      3
    );
  }

  // Footer note
  ctx.fillStyle = '#6D766F';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText(
    `${CONTACT_CONFIG.brandName}  —  ${CONTACT_CONFIG.tagline}`,
    leftX,
    height - 62
  );

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.95);
  });
}

/**
 * Formats a clean, structured plain-text message for Telegram and Email.
 */
export function buildFormattedOrderMessage({ formData, selectedTemplate, hasReferenceImage }) {
  const templateLabel = selectedTemplate
    ? `${selectedTemplate.name} (${selectedTemplate.categoryLabel})`
    : 'Custom Website Design (No template selected)';

  const featuresList =
    formData.features.length > 0 ? formData.features.map((f) => `• ${f}`).join('\n') : '• Standard setup';

  const lines = [
    `✨ New Website Project Request — ${CONTACT_CONFIG.brandName}`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `👤 Name: ${formData.name}`,
    `🏷️ Business: ${formData.businessName}`,
    `📩 Contact: ${formData.contact}`,
    `📂 Category: ${formData.category}`,
    `🛠️ Service: ${formData.serviceType}`,
    ``,
    `🎨 Chosen Design: ${templateLabel}`,
    `🎨 Preferred Colors:`,
    `   • Background: ${formData.colors.background}`,
    `   • Primary: ${formData.colors.primary}`,
    `   • Accent: ${formData.colors.accent}`,
    ``,
    `✅ Requested Features:`,
    featuresList,
    ``,
    `📝 Project Details & Modifications:`,
    formData.description || 'Not specified yet.',
  ];

  if (hasReferenceImage) {
    lines.push(``, `🖼️ Reference / Inspiration Image: Attached in my visual order card / photo.`);
  }

  lines.push(``, `Sent via ${CONTACT_CONFIG.brandName} — ${CONTACT_CONFIG.slogan}`);
  return lines.join('\n');
}
