import { Group, Text } from "@shopify/react-native-skia";
import React, { useMemo } from "react";

type PaperTotalsProps = {
  x: number;
  y: number;
  topWidth: number;
  bottomWidth: number;
  height: number;
  font: any;
  labelFont?: any;
  totalLabel?: string;
  totalValue?: string;
  perPersonLabel?: string;
  perPersonValue?: string;
};

export default function PaperTotals({
  x,
  y,
  topWidth,
  bottomWidth,
  height,
  font,
  labelFont,
  totalLabel = "Total",
  totalValue = "$30,000",
  perPersonLabel = "Per Person",
  perPersonValue = "$6,000",
}: PaperTotalsProps) {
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

  // Rows positions below the header area
  const yTotal = 110;
  const yPerPerson = 140;

  const { left: contentLeftTotal, contentWidth: contentWidthTotal } = getContentRectAt(yTotal);
  const { left: contentLeftPer, contentWidth: contentWidthPer } = getContentRectAt(yPerPerson);

  const totalValueWidth = measure(totalValue);
  const perPersonValueWidth = measure(perPersonValue);

  const totalLabelX = contentLeftTotal;
  const totalValueX = contentLeftTotal + contentWidthTotal - totalValueWidth;

  const perPersonLabelX = contentLeftPer;
  const perPersonValueX = contentLeftPer + contentWidthPer - perPersonValueWidth;

  return (
    <Group>
      <Text x={totalLabelX} y={y + yTotal - 18} text={totalLabel} color="#46556C" font={labelFont ?? font} />
      <Text x={totalValueX} y={y + yTotal - 18} text={totalValue} color="black" font={font} />

      <Text x={perPersonLabelX} y={y + yPerPerson - 18} text={perPersonLabel} color="#46556C" font={labelFont ?? font} />
      <Text x={perPersonValueX} y={y + yPerPerson - 18} text={perPersonValue} color="black" font={font} />
    </Group>
  );
}
