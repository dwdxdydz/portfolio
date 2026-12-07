import { renderShareImage } from "@/lib/og-image";

export const alt =
  "Ajit Pal Singh — Business & Data Analyst | SQL, Python, Power BI | IIT Bombay";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderShareImage();
}
