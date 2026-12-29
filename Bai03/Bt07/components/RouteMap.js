import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Polyline } from 'react-native-svg';

const W = 320;
const H = 200;
const PAD = 26;

// Vẽ đường đi từ các tọa độ, thu phóng cho vừa khung
export default function RouteMap({ points }) {
  if (points.length === 0) return <View style={styles.map} testID="RouteMap" />;

  // Ở vĩ độ cao, một độ kinh tuyến ngắn hơn một độ vĩ tuyến
  const ratio = Math.cos((points[0].latitude * Math.PI) / 180);
  const xs = points.map((p) => p.longitude * ratio);
  const ys = points.map((p) => -p.latitude);
  const [minX, minY] = [Math.min(...xs), Math.min(...ys)];
  const [w, h] = [Math.max(...xs) - minX, Math.max(...ys) - minY];
  const scale = Math.min((W - PAD * 2) / (w || 1e-9), (H - PAD * 2) / (h || 1e-9), 1e7);
  const place = (i) => [(W - w * scale) / 2 + (xs[i] - minX) * scale, (H - h * scale) / 2 + (ys[i] - minY) * scale];

  const path = points.map((_, i) => place(i).map((n) => n.toFixed(1)).join(',')).join(' ');
  const [startX, startY] = place(0);
  const [endX, endY] = place(points.length - 1);

  return (
    <View style={styles.map} testID="RouteMap" accessible accessibilityRole="image" accessibilityLabel={`Đường đi qua ${points.length} tọa độ`}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        <Polyline points={path} fill="none" stroke="#E8380D" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx={startX} cy={startY} r={9} fill="#FFFFFF" stroke="#17260F" strokeWidth={5} />
        <Circle cx={endX} cy={endY} r={10} fill="#17260F" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  map: { height: 200, borderRadius: 28, overflow: 'hidden', backgroundColor: '#CFE3AE' },
});
