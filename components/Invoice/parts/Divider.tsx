import { Line, vec } from "@shopify/react-native-skia";
import React, { useMemo } from "react";

type DividerProps = {
  x: number;
  y: number;
  topWidth: number;
  bottomWidth: number;
  height: number;
  offsetY?: number;
  alignWithOffsetY?: number;
};

export default function Divider({ x, y, topWidth, bottomWidth, height, offsetY = 90, alignWithOffsetY }: DividerProps) {
  const getLocalWidthAt = useMemo(() => {
    return (deltaY: number) => {
      const t = Math.max(0, Math.min(1, deltaY / height));
      return topWidth + (bottomWidth - topWidth) * t;
    };
  }, [topWidth, bottomWidth, height]);

  const horizontalPadding = 16;
  const getContentRectAt = (deltaY: number) => {
    const localWidth = getLocalWidthAt(deltaY);
    const left = x + (bottomWidth - localWidth) / 2 + horizontalPadding;
    const contentWidth = Math.max(0, localWidth - horizontalPadding * 2);
    return { left, contentWidth };
  };

  const referenceOffsetY = alignWithOffsetY ?? offsetY;
  const { left, contentWidth } = getContentRectAt(referenceOffsetY);
  const lineY = y + offsetY;

  return <Line p1={vec(left, lineY)} p2={vec(left + contentWidth, lineY)} color="#E6E7E899" strokeWidth={1} />;
}
