import { Group, Line, vec } from "@shopify/react-native-skia";
import React from "react";
import Person from "./Person";

interface TableProps {
  x: number;
  y: number;
  topWidth: number;
  bottomWidth: number;
  height: number;
  font: any;
}

export default function Table({ x, y, topWidth, bottomWidth, height, font }: TableProps) {
  return (
    <Group>
      <Line p1={vec(x + 80, y + 124)} p2={vec(x + 80, y + 370)} color="#E4E5E8" strokeWidth={1} />
      <Person
        x={x}
        y={y}
        topWidth={topWidth}
        bottomWidth={bottomWidth}
        height={height}
        font={font}
        status="paid"
        personName="You"
        shadowEnabled={true}
      />
      <Person
        x={x}
        y={y + 50}
        topWidth={topWidth}
        bottomWidth={bottomWidth}
        height={height}
        font={font}
        status="paid"
        personName="Mehmet"
      />
      <Person x={x} y={y + 100} topWidth={topWidth} bottomWidth={bottomWidth} height={height} font={font} status="paid" personName="Ayşe" />
      <Person
        x={x}
        y={y + 150}
        topWidth={topWidth}
        bottomWidth={bottomWidth}
        height={height}
        font={font}
        status="unpaid"
        personName="Ali"
      />
      <Person
        x={x}
        y={y + 200}
        topWidth={topWidth}
        bottomWidth={bottomWidth}
        height={height}
        font={font}
        status="unpaid"
        personName="Selin"
        shadowEnabled={true}
      />
    </Group>
  );
}
