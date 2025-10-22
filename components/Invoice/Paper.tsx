import { Group, matchFont } from "@shopify/react-native-skia";
import React, { useEffect, useState } from "react";
import { Platform, useWindowDimensions } from "react-native";
import { Easing, runOnJS, useAnimatedReaction, useSharedValue, withTiming } from "react-native-reanimated";
import Divider from "./parts/Divider";
import PaperHeader from "./parts/PaperHeader";
import PaperShape from "./parts/PaperShape";
import PaperTotals from "./parts/PaperTotals";
// import Person from "./parts/Person";
import ActionButtons from "./parts/ActionButtons";
import PaymentStatus from "./parts/PaymentStatus";
import Table from "./parts/Table";
import { createRoundedTrapezoidPath } from "./parts/trapezoid";

export default function Paper() {
  const { width } = useWindowDimensions();

  const platformFontFamily = Platform.select({ ios: "Courier New", android: "monospace", default: "monospace" });
  const skiaFontStyle = {
    fontFamily: platformFontFamily,
    fontSize: 15,
    fontStyle: "normal",
    fontWeight: "100",
  };
  const font = matchFont(skiaFontStyle as any);

  // Use a different, more default-looking font for totals
  const totalsFontFamily = Platform.select({ ios: "Helvetica", android: "sans-serif", default: "Arial" });
  const totalsFontStyle = {
    fontFamily: totalsFontFamily,
    fontSize: 18,
    fontStyle: "normal",
    fontWeight: "400",
  };
  const totalsFont = matchFont(totalsFontStyle as any);

  const unpaidFontFamily = Platform.select({ ios: "Helvetica", android: "sans-serif", default: "Arial" });
  const unpaidFontStyle = {
    fontFamily: unpaidFontFamily,
    fontSize: 20,
    fontStyle: "normal",
    fontWeight: "400",
  };
  const unpaidFont = matchFont(unpaidFontStyle as any);

  // Lighter label font for left-side labels
  const labelFontStyle = {
    fontFamily: totalsFontFamily,
    fontSize: 15,
    fontStyle: "normal",
    fontWeight: "400",
  } as any;
  const labelFont = matchFont(labelFontStyle);

  const title = "Trip Invoice - Japan Summer 2025";

  const bottomWidth = width - 56; // margin 24 on each side
  const topWidth = bottomWidth * 0.9; // smaller top
  const height = 564;
  const radius = 8;

  const x = (width - bottomWidth) / 2;
  const y = 52; // positioned below header/hero area

  const path = createRoundedTrapezoidPath(x, y, topWidth, bottomWidth, height, radius);
  // Animation: slide paper down from above as if printing (bridged via runOnJS)
  const translateY = useSharedValue(-height - y + 610);
  const [ty, setTy] = useState(-height - y);

  useAnimatedReaction(
    () => translateY.value,
    (val) => {
      runOnJS(setTy)(val);
    }
  );

  useEffect(() => {
    translateY.value = withTiming(0, { duration: 1400, easing: Easing.out(Easing.cubic) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Group transform={[{ translateY: ty }]}>
      <PaperShape x={x} y={y} topWidth={topWidth} bottomWidth={bottomWidth} height={height} radius={radius} />
      <Group clip={path}>
        <PaperHeader x={x} y={y} topWidth={topWidth} bottomWidth={bottomWidth} height={height} title={title} font={font} />
        <PaperTotals x={x} y={y} topWidth={topWidth} bottomWidth={bottomWidth} height={height} font={totalsFont} labelFont={labelFont} />
        <Divider x={x} y={y} topWidth={topWidth} bottomWidth={bottomWidth} height={height} alignWithOffsetY={110} offsetY={142} />
        <Table x={x} y={y + 32} topWidth={topWidth} bottomWidth={bottomWidth} height={height} font={labelFont} />
        <PaymentStatus
          currentStep={3}
          unpaidFont={unpaidFont}
          font={labelFont}
          x={x}
          y={y + 32 + 370 + 12}
          width={bottomWidth - 16}
          height={88}
        />
        <ActionButtons font={labelFont} x={x} y={y + 32 + 370 + 12 + 88} width={bottomWidth - 16} height={88} />
      </Group>
    </Group>
  );
}
