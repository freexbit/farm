import { cardStyle } from "../components/layout/styles";

export function PestDiagnosisPage() {
  return (
    <section style={cardStyle}>
      <h2 style={{ margin: "0 0 8px", fontSize: 16 }}>병해충 AI 진단</h2>
      <p style={{ margin: 0, fontSize: 14, color: "#475569" }}>
        드론·엽색 이미지 분석 파이프라인 연동 예정 화면입니다.
      </p>
    </section>
  );
}