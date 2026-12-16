/**
 * Utility แปลงสีจาก AntD Token (hex / rgb) เป็น rgba เพื่อทำGlow/Hover effect
 * โดยไม่ต้อง Hardcode สีใด ๆ ใน Component
 */
export const withAlpha = (color: string, alpha: number): string => {
  const hex = color.trim();

  if (hex.startsWith('#')) {
    const normalized =
      hex.length === 4
        ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
        : hex;

    const r = Number.parseInt(normalized.slice(1, 3), 16);
    const g = Number.parseInt(normalized.slice(3, 5), 16);
    const b = Number.parseInt(normalized.slice(5, 7), 16);

    if ([r, g, b].every((value) => !Number.isNaN(value))) {
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }

  const rgbMatch = hex.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (rgbMatch) {
    return `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${alpha})`;
  }

  return hex;
};
