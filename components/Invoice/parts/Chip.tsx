import { Circle, Group, Line, RoundedRect, Text } from "@shopify/react-native-skia";
import React from "react";

export type ChipStatus = "paid" | "unpaid";

type ChipProps = {
  x: number;
  y: number;
  status: ChipStatus;
  font: any;
};

export default function Chip({ x, y, status, font }: ChipProps) {
  const isPaid = status === "paid";
  const label = isPaid ? "Paid" : "Unpaid";

  const paddingX = 10;
  const height = 28;
  const textY = y + 15;
  const iconSize = 15;
  const iconSpacing = 6;

  const measure = (t: string) => {
    const f: any = font as any;
    if (f?.measureText) return f.measureText(t).width;
    if (f?.getTextWidth) return f.getTextWidth(t);
    return t.length * 10;
  };

  const textWidth = measure(label);
  const contentWidth = iconSize + iconSpacing + textWidth;
  const width = Math.max(44, contentWidth + paddingX * 2);

  return (
    <Group>
      <RoundedRect x={x} y={y} width={width} height={height} r={8} color={"white"}></RoundedRect>
      <RoundedRect x={x} y={y} width={width} height={height} r={8} color={"#E2E3E699"} style="stroke" strokeWidth={2} />
      {(() => {
        const contentX = x + (width - contentWidth) / 2;
        const iconX = contentX;
        const iconY = y + (height - iconSize) / 2;
        const textX = contentX + iconSize + iconSpacing;
        const color = isPaid ? "#3BC393" : "#F57929";
        return (
          <Group>
            {isPaid ? (
              <Group>
                <Circle cx={iconX + iconSize / 2} cy={iconY + iconSize / 2} r={iconSize / 2} color={color} />
                <Line
                  p1={{ x: iconX + iconSize * 0.26, y: iconY + iconSize * 0.56 }}
                  p2={{ x: iconX + iconSize * 0.44, y: iconY + iconSize * 0.72 }}
                  color={"white"}
                  strokeWidth={2}
                />
                <Line
                  p1={{ x: iconX + iconSize * 0.44, y: iconY + iconSize * 0.72 }}
                  p2={{ x: iconX + iconSize * 0.7, y: iconY + iconSize * 0.36 }}
                  color={"white"}
                  strokeWidth={2}
                />
              </Group>
            ) : (
              <Group>
                <Circle cx={iconX + iconSize / 2} cy={iconY + iconSize / 2} r={iconSize / 2} color={color} />
                <Line
                  p1={{ x: iconX + 3.5, y: iconY + 3.5 }}
                  p2={{ x: iconX + iconSize - 3.5, y: iconY + iconSize - 3.5 }}
                  color={"white"}
                  strokeWidth={2}
                />
                <Line
                  p1={{ x: iconX + iconSize - 3.5, y: iconY + 3.5 }}
                  p2={{ x: iconX + 3.5, y: iconY + iconSize - 3.5 }}
                  color={"white"}
                  strokeWidth={2}
                />
              </Group>
            )}
            <Text x={textX} y={textY + 3} text={label} color={"#505464"} font={font} />
          </Group>
        );
      })()}
    </Group>
  );
}
