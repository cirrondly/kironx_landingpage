import type { NextRequest } from "next/server";
import OpenGraphImage from "../opengraph-image";

export const runtime = "edge";
export const contentType = "image/png";
export const revalidate = 3600;

export async function GET(_req: NextRequest) {
  // Delegate to the existing Open Graph generator to keep a single source of truth.
  return OpenGraphImage();
}
