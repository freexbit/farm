import { cardStyle } from "../components/layout/styles";

export function DevicesDronePage() {
  return (
    <section style={cardStyle}>
      <h2 style={{ margin: "0 0 8px", fontSize: 16 }}>기기 / 드론 제어</h2>
      <p style={{ margin: 0, fontSize: 14, color: "#475569" }}>
        게이트웨이·드론 텔레메트리 및 미션 큐 연동 예정 화면입니다.
      </p>
    </section>
  );
}