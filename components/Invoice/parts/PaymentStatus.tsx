import { Circle, Group, Path, RoundedRect, Shadow, Text } from "@shopify/react-native-skia";
import React from "react";

type PaymentStatusProps = {
  font: any;
  unpaidFont: any;
  x: number;
  y: number;
  width: number;
  height: number;
  currentStep?: number; // 0-4, where 0 is first step, 4 is last step
};

export default function PaymentStatus({ font, unpaidFont, x, y, width, height, currentStep = 0 }: PaymentStatusProps) {
  return (
    <Group>
      <RoundedRect x={x + 16} y={y} width={width - 16} height={height} r={10} color={"white"}></RoundedRect>
      <RoundedRect x={x + 16} y={y} width={width - 16} height={height} r={10} color={"#E2E3E699"} style="stroke" strokeWidth={1} />
      <Text x={x + 28} y={y + 32} text="Payment Status" font={font} />
      <Text x={x + width - 86} y={y + 32} text="UNPAID" color="black" font={unpaidFont} />
      <Group>
        {/* Progress bar with 5 points */}
        {Array.from({ length: 5 }, (_, index) => {
          const pointX = x + 40 + (index * (width - 64)) / 4;
          const pointY = y + 60;
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isFuture = index > currentStep;

          return (
            <Group key={index}>
              {index < 4 && (
                <RoundedRect
                  x={pointX + 8}
                  y={pointY - 4}
                  width={(width - 80) / 4 - 16}
                  height={8}
                  r={1}
                  color={index < currentStep ? "#020617" : "#F1F5F9"}
                />
              )}

              {/* Outer circle with transparent color */}
              <Circle cx={pointX} cy={pointY} r={14} color={isCompleted ? "#ffffff" : isCurrent ? "#ffffff" : "#ffffff"}>
                <Shadow dx={0} dy={2} blur={4} color="#00000026" />
              </Circle>

              {/* Inner circle with solid color */}
              <Circle cx={pointX} cy={pointY} r={8} color={isCompleted ? "#20C85E" : isCurrent ? "black" : "#ffffff"} />

              {/* Tick mark for completed points */}
              {isCompleted && (
                <Path
                  path={`M ${pointX - 4} ${pointY} L ${pointX - 1} ${pointY + 3} L ${pointX + 4} ${pointY - 2}`}
                  color="white"
                  style="stroke"
                  strokeWidth={2}
                />
              )}
            </Group>
          );
        })}
      </Group>
    </Group>
  );
}
