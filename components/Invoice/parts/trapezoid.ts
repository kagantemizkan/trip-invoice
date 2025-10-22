import { Skia } from "@shopify/react-native-skia";

export function createRoundedTrapezoidPath(x: number, y: number, topWidth: number, bottomWidth: number, height: number, radius: number) {
  const path = Skia.Path.Make();

  const topLeft = { x: x + (bottomWidth - topWidth) / 2, y };
  const topRight = { x: topLeft.x + topWidth, y };
  const bottomRight = { x: x + bottomWidth, y: y + height };
  const bottomLeft = { x, y: y + height };

  const moveTowards = (from: { x: number; y: number }, to: { x: number; y: number }, d: number) => {
    const vx = to.x - from.x;
    const vy = to.y - from.y;
    const len = Math.hypot(vx, vy) || 1;
    const ux = vx / len;
    const uy = vy / len;
    return { x: from.x + ux * d, y: from.y + uy * d };
  };

  const edgeLengths = [
    Math.hypot(topRight.x - topLeft.x, topRight.y - topLeft.y),
    Math.hypot(bottomRight.x - topRight.x, bottomRight.y - topRight.y),
    Math.hypot(bottomLeft.x - bottomRight.x, bottomLeft.y - bottomRight.y),
    Math.hypot(topLeft.x - bottomLeft.x, topLeft.y - bottomLeft.y),
  ];
  const maxR = Math.max(1, Math.min(...edgeLengths.map((l) => l / 2)));
  const r = Math.min(radius, maxR);

  const TL_to_TR = moveTowards(topLeft, topRight, r);
  const TR_to_TL = moveTowards(topRight, topLeft, r);

  const TR_to_BR = moveTowards(topRight, bottomRight, r);
  const BR_to_TR = moveTowards(bottomRight, topRight, r);

  const BR_to_BL = moveTowards(bottomRight, bottomLeft, r);
  const BL_to_BR = moveTowards(bottomLeft, bottomRight, r);

  const BL_to_TL = moveTowards(bottomLeft, topLeft, r);
  const TL_to_BL = moveTowards(topLeft, bottomLeft, r);

  path.moveTo(TL_to_TR.x, TL_to_TR.y);
  path.lineTo(TR_to_TL.x, TR_to_TL.y);
  path.quadTo(topRight.x, topRight.y, TR_to_BR.x, TR_to_BR.y);

  path.lineTo(BR_to_TR.x, BR_to_TR.y);
  path.quadTo(bottomRight.x, bottomRight.y, BR_to_BL.x, BR_to_BL.y);

  path.lineTo(BL_to_BR.x, BL_to_BR.y);
  path.quadTo(bottomLeft.x, bottomLeft.y, BL_to_TL.x, BL_to_TL.y);

  path.lineTo(TL_to_BL.x, TL_to_BL.y);
  path.quadTo(topLeft.x, topLeft.y, TL_to_TR.x, TL_to_TR.y);

  path.close();
  return path;
}
