import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { event } from "@/content/event";
import { formatDateRange } from "@/lib/format";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoData = await readFile(join(process.cwd(), "public/images/swasthya4all.png"), "base64");

export default function OpengraphImage() {
  const { identity, dates } = event;
  const when =
    dates.status === "confirmed" ? formatDateRange(dates.value) : "Dates to be announced";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#F8EFDE",
        color: "#17382A",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
        <div style={{ fontSize: 28, fontWeight: 600, color: "#8F3E2A", letterSpacing: 1 }}>
          {when.toUpperCase()}
        </div>
        <div
          style={{ fontSize: 92, fontWeight: 700, lineHeight: 1, marginTop: 24, letterSpacing: -3 }}
        >
          {identity.name}
        </div>
        <div style={{ fontSize: 36, lineHeight: 1.25, marginTop: 28, color: "#435747" }}>
          {identity.theme}
        </div>
        <div style={{ fontSize: 26, marginTop: 18 }}>
          {`Organized by ${identity.organizingInstitution}`}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders this element into a PNG. */}
      <img
        src={`data:image/png;base64,${logoData}`}
        alt="Swasthya4All logo"
        width={340}
        height={340}
        style={{ flexShrink: 0, borderRadius: 28 }}
      />
    </div>,
    size,
  );
}
