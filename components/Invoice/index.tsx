import { Canvas, LinearGradient, RoundedRect, Shadow, vec } from "@shopify/react-native-skia";
import React from "react";
import { Dimensions } from "react-native";
import Paper from "./Paper";
const { width, height } = Dimensions.get("window");

export default function Invoice() {
  const outerX = 16;
  const outerY = 20;
  const outerWidth = width - 32;
  const outerHeight = 114;

  const innerHeight = 28;
  const innerWidth = (width - 36) / 1.1;
  const innerX = outerX + (outerWidth - innerWidth) / 2;
  const innerY = outerY + (outerHeight - innerHeight) / 2;
  return (
    <Canvas style={{ flex: 1 }}>
      <RoundedRect x={outerX} y={outerY} width={outerWidth} height={outerHeight} r={18}>
        <RoundedRect x={innerX} y={innerY / 1.5} width={innerWidth} height={innerHeight} r={18} color="black">
          <Shadow dx={1} dy={1} blur={5} color="#252934" inner />
          <Shadow dx={-1} dy={-1} blur={5} color="#40424B" inner />
        </RoundedRect>

        <LinearGradient start={vec(0, 0)} end={vec(0, 114)} colors={["#565656", "#202123"]} />
        <Shadow dx={-1} dy={-1} blur={1} color="#17191B" inner />
        <Shadow dx={10} dy={10} blur={15} color="#00000040" />
      </RoundedRect>
      <Paper />
    </Canvas>
  );
}
