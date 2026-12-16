import { ImageResponse } from "next/og";

export const alt = "Waleed Almogbel — Senior Software Engineer & Product Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 76, background: "#0B111B", color: "#F1F5F9" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#5EEAD4", fontSize: 27 }}>
          <span>WA.</span><span>leedalmogbel.com</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: "#AAB8C8", marginBottom: 18 }}>Waleed Almogbel</div>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>Senior Software Engineer</div>
          <div style={{ fontSize: 72, fontWeight: 700, color: "#5EEAD4", lineHeight: 1.1 }}>&amp; Product Builder.</div>
        </div>
        <div style={{ display: "flex", fontSize: 25, color: "#AAB8C8", borderTop: "1px solid #2B3C4D", paddingTop: 25 }}>Backend systems · Enterprise applications · Independent products</div>
      </div>
    ),
    size,
  );
}
