import { NextResponse } from "next/server";
import { buildBackendApiUrl, getBackendAuthHeaders } from "@/lib/config";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = (searchParams.get("category") || "iphone").toLowerCase();
  const search = searchParams.get("search") || "";

  const headers = getBackendAuthHeaders();
  const targetUrl = new URL(buildBackendApiUrl("upgrade-devices/"));
  targetUrl.searchParams.set("category", category);
  targetUrl.searchParams.set("page_size", "50");
  if (search) targetUrl.searchParams.set("search", search);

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
          error: `Upgrade devices API responded with HTTP ${response.status}`,
          results: [],
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    const results = Array.isArray(data.results)
      ? data.results
      : Array.isArray(data)
      ? data
      : [];

    return NextResponse.json({
      connected: true,
      error: null,
      results,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Connection failed";
    return NextResponse.json(
      {
        connected: false,
        error: `Upgrade devices API is not reachable (${message}).`,
        results: [],
      },
      { status: 200 }
    );
  }
}

