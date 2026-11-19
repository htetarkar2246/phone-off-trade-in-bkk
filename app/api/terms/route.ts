import { NextResponse } from "next/server";
import { buildBackendApiUrl, getBackendAuthHeaders } from "@/lib/config";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = (searchParams.get("category") || "iphone").toLowerCase();

  const headers = getBackendAuthHeaders();
  const targetUrl = new URL(buildBackendApiUrl("terms/"));
  targetUrl.searchParams.set("category", category);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const response = await fetch(targetUrl.toString(), {
      headers,
      signal: controller.signal,
      cache: "no-store",
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      return NextResponse.json(
        {
          connected: false,
          error: `Backend terms API responded with HTTP ${response.status}`,
          data: null,
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    return NextResponse.json({
      connected: true,
      error: null,
      data,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Connection failed";
    return NextResponse.json(
      {
        connected: false,
        error: `Terms API is not reachable (${message}).`,
        data: null,
      },
      { status: 200 }
    );
  }
}

