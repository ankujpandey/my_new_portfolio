import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PERSON } from "@/lib/site";

export const alt = `${PERSON.name}, ${PERSON.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share preview for Google, LinkedIn, WhatsApp, X, etc.
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", "my_image.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          background: "linear-gradient(135deg, #fff7ed 0%, #ffe4e6 55%, #fef3c7 100%)",
        }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 84, fontWeight: 800, color: "#0f172a", lineHeight: 1.05 }}>
            {PERSON.name}
          </div>
          <div style={{ marginTop: 20, fontSize: 40, fontWeight: 600, color: "#ea580c" }}>
            {PERSON.jobTitle}
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#475569", lineHeight: 1.4 }}>
            TypeScript · React · Next.js · Node.js
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={420}
          height={457}
          style={{ borderRadius: 32, objectFit: "cover" }}
        />
      </div>
    ),
    size,
  );
}
