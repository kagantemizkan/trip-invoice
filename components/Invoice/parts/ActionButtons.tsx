import { Group, RoundedRect, Shadow, Text } from "@shopify/react-native-skia";
import React from "react";

type ActionButtonsProps = {
  font: any;
  x: number;
  y: number;
  width: number;
  height: number;
};

export default function ActionButtons({ font, x, y, width, height }: ActionButtonsProps) {
  return (
    <Group>
      <RoundedRect x={x + 16} y={y + 14} width={150} height={34} r={100} color="#2F3140">
        <RoundedRect x={x + 16} y={y + 14} width={150} height={34} r={100} color="#010311" style="stroke" strokeWidth={1} />
        <Shadow dx={1} dy={2} blur={4} color="#00000026" />
        <Shadow dx={1} dy={1} blur={3} color="#ffffff50" inner />
        <Text x={x + 36} y={y + 36} text="Send Reminder" font={font} color="white" />
      </RoundedRect>

      <RoundedRect x={x + width - 150} y={y + 14} width={150} height={34} r={100} color="white">
        <RoundedRect x={x + width - 150} y={y + 14} width={150} height={34} r={100} color="#E2E8F0" style="stroke" strokeWidth={1} />
        <Shadow dx={1} dy={2} blur={3} color="#00000020" />
        <Text x={x + width - 135} y={y + 36} text="Download Invoice" font={font} color="black" />
      </RoundedRect>
    </Group>
  );
}
