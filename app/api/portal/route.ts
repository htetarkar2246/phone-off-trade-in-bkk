import { NextResponse } from "next/server";
import { buildBackendApiUrl, getBackendAuthHeaders } from "@/lib/config";

export async function GET() {
  const headers = getBackendAuthHeaders();
  const targetUrl = buildBackendApiUrl("portal/");

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const response = await fetch(targetUrl, {
      headers,
      signal: controller.signal,
      cache: "no-store",
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      return NextResponse.json(
        {
          connected: false,
          error: `Backend portal API responded with HTTP ${response.status}`,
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
        error: `Portal API is not reachable (${message}).`,
        data: null,
      },
      { status: 200 }
    );
  }
}

