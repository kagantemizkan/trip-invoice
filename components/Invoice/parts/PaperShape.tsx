import { Group, LinearGradient, Path, Rect, Shadow, vec } from "@shopify/react-native-skia";
import React from "react";
import { useWindowDimensions } from "react-native";
import { createRoundedTrapezoidPath } from "./trapezoid";

type PaperShapeProps = {
  x: number;
  y: number;
  topWidth: number;
  bottomWidth: number;
  height: number;
  radius: number;
};

export default function PaperShape({ x, y, topWidth, bottomWidth, height, radius }: PaperShapeProps) {
  const { width } = useWindowDimensions();
  const path = createRoundedTrapezoidPath(x, y, topWidth, bottomWidth, height, radius);
  return (
    <>
      <Path path={path} color="#FFFFFF">
        <Shadow dx={0} dy={6} blur={12} color="#00000026" />
      </Path>
      <Group clip={path}>
        <Rect x={0} y={y} width={width} height={70}>
          <LinearGradient start={vec(0, y - 7)} end={vec(0, y + 70)} colors={["#000000", "#FFFFFF"]} />
        </Rect>
      </Group>
    </>
  );
}
