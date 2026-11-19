import { NextResponse } from "next/server";
import { buildBackendApiUrl, getBackendAuthHeaders } from "@/lib/config";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { connected: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const headers = {
    ...getBackendAuthHeaders(),
    "Content-Type": "application/json",
  };
  const targetUrl = buildBackendApiUrl("estimates/");

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(targetUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    });
    clearTimeout(timeoutId);

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          connected: true,
          error: data.detail || data.answers || "Failed to calculate estimate.",
          data,
        },
        { status: response.status }
      );
    }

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
        error: `Estimates API is not reachable (${message}).`,
        data: null,
      },
      { status: 200 }
    );
  }
}

