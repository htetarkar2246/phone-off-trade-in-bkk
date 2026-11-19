import { NextResponse } from "next/server";

interface PublicDeviceVariantRaw {
  id: string;
  model_id: string;
  model_name: string;
  device_type: string;
  storage_gb?: number | null;
  storage_label?: string | null;
  connectivity?: string | null;
  chip?: string | null;
  ram_gb?: number | null;
  screen_size?: string | null;
  case_size_mm?: number | null;
  specification_summary?: string | null;
  display_name?: string | null;
  sort_order?: number;
  base_price?: number;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = (searchParams.get("category") || "iphone").toLowerCase();
  const search = searchParams.get("search") || "";

  const backendBaseUrl =
    process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:8000/api";
  
  // Normalize url
  const normalizedBase = backendBaseUrl.replace(/\/+$/, "");
  const targetUrl = new URL(
    normalizedBase.endsWith("/api")
      ? `${normalizedBase}/public/devices/`
      : `${normalizedBase}/api/public/devices/`
  );
  targetUrl.searchParams.set("category", category);
  targetUrl.searchParams.set("page_size", "100");
  if (search) {
    targetUrl.searchParams.set("search", search);
  }

  const headers: HeadersInit = {
    Accept: "application/json",
  };
  const token = process.env.BACKEND_API_TOKEN;
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
    headers["X-Public-Deployment-Key"] = token;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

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
          error: `Backend API responded with status ${response.status}`,
          results: [],
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    const rawItems: PublicDeviceVariantRaw[] = Array.isArray(data.results)
      ? data.results
      : Array.isArray(data)
      ? data
      : [];

    return NextResponse.json({
      connected: true,
      error: null,
      results: rawItems,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Connection failed";
    return NextResponse.json(
      {
        connected: false,
        error: `API server is not connected or unreachable (${message}).`,
        results: [],
      },
      { status: 200 }
    );
  }
}
