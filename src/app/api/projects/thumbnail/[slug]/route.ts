import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const project = await prisma.project.findUnique({
      where: { slug },
      select: { thumbnail: true },
    });

    const dataUrl = project?.thumbnail;
    if (!dataUrl) {
      return new NextResponse("Not Found", { status: 404 });
    }

    if (!dataUrl.startsWith("data:")) {
      return NextResponse.redirect(new URL(dataUrl, "http://localhost"));
    }

    const commaIndex = dataUrl.indexOf(",");
    if (commaIndex === -1) {
      return new NextResponse("Invalid image data", { status: 400 });
    }

    const header = dataUrl.slice(5, commaIndex);
    const mimeType = header.split(";")[0] || "image/png";
    const base64Data = dataUrl.slice(commaIndex + 1);
    const buffer = Buffer.from(base64Data, "base64");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Thumbnail stream error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
