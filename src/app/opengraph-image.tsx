import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "আমার দোকান — দোকানের হিসাব এখন একদম সহজ";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 90px",
          background: "linear-gradient(135deg, #FAF6EE 0%, #EDE9FE 55%, #ECFCCB 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="300" height="300" viewBox="0 0 512 512">
          <rect width="512" height="512" rx="112" fill="#0B6350" />
          <path
            d="M116 196 L148 116 Q152 104 166 104 H346 Q360 104 364 116 L396 196 Q396 224 368 224 Q340 224 340 196 Q340 224 312 224 Q284 224 284 196 Q284 224 256 224 Q228 224 228 196 Q228 224 200 224 Q172 224 172 196 Q172 224 144 224 Q116 224 116 196 Z"
            fill="#FAF6EE"
          />
          <path
            d="M196 104 L186 200 Q200 212 214 200 L216 104 Z M296 104 L298 200 Q312 212 326 200 L316 104 Z"
            fill="#F6D34A"
          />
          <path
            d="M256 268 C224 244 176 238 136 250 V392 C176 380 224 386 256 410 C288 386 336 380 376 392 V250 C336 238 288 244 256 268 Z"
            fill="#FFFFFF"
          />
          <circle cx="368" cy="372" r="52" fill="#F6D34A" stroke="#0B6350" strokeWidth="10" />
          <path
            d="M342 372 L360 390 L396 350"
            stroke="#0B6350"
            strokeWidth="17"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 84, fontWeight: 800, color: "#171717", letterSpacing: -2 }}>
            Amar Dokan
          </div>
          <div style={{ fontSize: 40, fontWeight: 600, color: "#0B6350", lineHeight: 1.35 }}>
            Dokaner hisab ekhon ekdom sohoj
          </div>
          <div style={{ fontSize: 30, color: "#525252" }}>
            Stock · POS · Baki khata · Invoice · Reports
          </div>
        </div>
      </div>
    ),
    size,
  );
}
