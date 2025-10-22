import { Group, Line, RoundedRect, Shadow, Text, vec } from "@shopify/react-native-skia";
import React from "react";
import { Dimensions } from "react-native";
import { getRandomPastelColor } from "../../../utils/colors";
import Chip, { type ChipStatus } from "./Chip";

const { width } = Dimensions.get("window");
type PersonProps = {
  x: number;
  y: number;
  topWidth: number;
  bottomWidth: number;
  height: number;
  font: any;
  labelFont?: any;
  /** top position of the row relative to y */
  offsetY?: number;
  status?: ChipStatus;
  personName: string;
  shadowEnabled?: boolean;
};

export default function Person({
  x,
  y,
  topWidth,
  bottomWidth,
  height,
  font,
  labelFont,
  offsetY = 168,
  status = "paid",
  personName,
  shadowEnabled = false,
}: PersonProps) {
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

  const squareSize = 32;
  const { left: contentLeft, contentWidth } = getContentRectAt(offsetY);
  const squareX = contentLeft;
  const squareY = y + offsetY - squareSize;

  const nameText = personName;
  const measure = (t: string) => {
    const f: any = font as any;
    if (f?.measureText) return f.measureText(t).width;
    if (f?.getTextWidth) return f.getTextWidth(t);
    return t.length * 10;
  };
  const nameX = squareX + 62;
  const baselineY = squareY + 14;

  // Right-align chip within content area
  const chipLabel = status === "paid" ? "Paid" : "Unpaid";
  const chipTextWidth = measure(chipLabel);
  const chipPaddingX = 10;
  const chipMinWidth = 44;
  const chipIconSize = 12;
  const chipIconSpacing = 6;
  const chipContentWidth = chipIconSize + chipIconSpacing + chipTextWidth;
  const chipWidth = Math.max(chipMinWidth, chipContentWidth + chipPaddingX * 2);
  const chipX = contentLeft + contentWidth - chipWidth;
  const chipYTop = baselineY - 15;

  return (
    <Group>
      <RoundedRect x={squareX + 8} y={squareY - 8} width={squareSize} height={squareSize} r={100} color={getRandomPastelColor()}>
        {shadowEnabled && <Shadow dx={0} dy={2} blur={4} color="#00000026" />}
      </RoundedRect>
      <Text x={nameX} y={baselineY} text={nameText} color="black" font={font} />
      <Chip x={chipX} y={chipYTop - 4} status={status} font={font} />
      <Line
        p1={vec(squareX, squareY + squareSize + 2)}
        p2={vec(width - squareX, squareY + squareSize + 2)}
        color="#E4E6E899"
        strokeWidth={1}
      />
    </Group>
  );
}
