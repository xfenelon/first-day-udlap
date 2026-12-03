// El oso que aparece en toda la app (usa el que escogió el usuario)
import { Image, ImageStyle, StyleProp } from "react-native";
import { BEARS, useBear } from "../data/bear";

const WAVE = require("../../assets/images/bear-wave.gif");

export default function Bear({
  style,
  waving = false,
}: {
  style?: StyleProp<ImageStyle>;
  waving?: boolean;
}) {
  const id = useBear();
  const bear = BEARS.find((b) => b.id === id) ?? BEARS[0];
  // El GIF que saluda solo existe para el oso café
  const source = waving && id === "brown" ? WAVE : bear.image;
  return <Image source={source} style={style} resizeMode="contain" accessibilityLabel="Bear mascot" />;
}