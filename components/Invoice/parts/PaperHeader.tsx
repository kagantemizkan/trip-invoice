import { Group, Text } from "@shopify/react-native-skia";
import React, { useMemo } from "react";

type PaperHeaderProps = {
  y: number;
  topWidth: number;
  bottomWidth: number;
  height: number;
  x: number;
  title: string;
  font: any;
};

export default function PaperHeader({ x, y, topWidth, bottomWidth, height, title, font }: PaperHeaderProps) {
  const centerX = x + bottomWidth / 2;

  const measure = useMemo(() => {
    const f: any = font as any;
    return (t: string) => {
      if (f?.measureText) return f.measureText(t).width;
      if (f?.getTextWidth) return f.getTextWidth(t);
      return t.length * 10;
    };
  }, [font]);

  const getLocalWidthAt = (deltaY: number) => {
    const t = Math.max(0, Math.min(1, deltaY / height));
    return topWidth + (bottomWidth - topWidth) * t;
  };
  const horizontalPadding = 16;
  const getContentRectAt = (deltaY: number) => {
    const localWidth = getLocalWidthAt(deltaY);
    const left = x + (bottomWidth - localWidth) / 2 + horizontalPadding;
    const contentWidth = Math.max(0, localWidth - horizontalPadding * 2);
    return { left, contentWidth };
  };

  const y1 = 25;
  const y2 = 40;
  const y3 = 55;

  const titleWidth = measure(title);
  const { left: contentLeft2, contentWidth: contentWidth2 } = getContentRectAt(y2);
  const titleX = contentLeft2 + Math.max(0, (contentWidth2 - titleWidth) / 2);

  const dashGlyphWidth = measure("-");
  const buildDash = (availableWidth: number) => {
    let count = Math.max(1, Math.floor(availableWidth / dashGlyphWidth));
    let line = "-".repeat(count);
    let w = measure(line);
    while (count > 1 && w > availableWidth) {
      count -= 1;
      line = "-".repeat(count);
      w = measure(line);
    }
    return { line, width: w };
  };

  const { left: contentLeft1, contentWidth: contentWidth1 } = getContentRectAt(y1);
  const localWidth1 = getLocalWidthAt(y1);
  const extraDashSymbols = 2;
  const allowedWidth1 = Math.min(localWidth1 - 4, contentWidth1 + extraDashSymbols * dashGlyphWidth);
  const dash1 = buildDash(allowedWidth1);
  const lineX1 = centerX - dash1.width / 2;

  const { left: contentLeft3, contentWidth: contentWidth3 } = getContentRectAt(y3);
  const localWidth3 = getLocalWidthAt(y3);
  const allowedWidth3 = Math.min(localWidth3 - 4, contentWidth3 + extraDashSymbols * dashGlyphWidth);
  const dash3 = buildDash(allowedWidth3);
  const lineX3 = centerX - dash3.width / 2;

  return (
    <Group style="stroke" strokeWidth={0.7}>
      <Text x={lineX1} y={y + y1} text={dash1.line} color="black" font={font} />
      <Text x={titleX} y={y + y2} text={title} color="black" font={font} />
      <Text x={lineX3} y={y + y3} text={dash3.line} color="black" font={font} />
    </Group>
  );
}
