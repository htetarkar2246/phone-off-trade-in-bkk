import { NextResponse } from "next/server";
import { buildBackendApiUrl, getBackendAuthHeaders } from "@/lib/config";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!id) {
    return NextResponse.json(
      { connected: false, error: "Variant ID is required.", data: null },
      { status: 400 }
    );
  }

  const headers = getBackendAuthHeaders();
  const targetUrl = buildBackendApiUrl(`devices/${encodeURIComponent(id)}/assessment/`);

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
          error: `Backend assessment API responded with HTTP ${response.status}`,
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
        error: `Assessment API is not reachable (${message}).`,
        data: null,
      },
      { status: 200 }
    );
  }
}

