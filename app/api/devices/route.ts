import { NextResponse } from "next/server";
import { buildBackendApiUrl, getBackendAuthHeaders } from "@/lib/config";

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
  const pageParam = searchParams.get("page");

  const headers = getBackendAuthHeaders();

  try {
    // If a specific page is requested, fetch that single page
    if (pageParam) {
      const targetUrl = new URL(buildBackendApiUrl("devices/"));
      targetUrl.searchParams.set("category", category);
      targetUrl.searchParams.set("page", pageParam);
      if (search) targetUrl.searchParams.set("search", search);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);
      const res = await fetch(targetUrl.toString(), {
        headers,
        signal: controller.signal,
        cache: "no-store",
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        return NextResponse.json(
          {
            connected: false,
            error: `Backend API responded with HTTP ${res.status}`,
            results: [],
          },
          { status: 200 }
        );
      }

      const data = await res.json();
      const results: PublicDeviceVariantRaw[] = Array.isArray(data.results)
        ? data.results
        : Array.isArray(data)
        ? data
        : [];

      return NextResponse.json({
        connected: true,
        count: data.count ?? results.length,
        totalPages: data.total_pages ?? 1,
        page: data.page ?? 1,
        error: null,
        results,
      });
    }

    // Otherwise, paginate through all items (up to max 5 pages / 250 items) so selector has complete catalog
    let allResults: PublicDeviceVariantRaw[] = [];
    let currentPage = 1;
    let hasNext = true;
    let totalCount = 0;

    while (hasNext && currentPage <= 5) {
      const targetUrl = new URL(buildBackendApiUrl("devices/"));
      targetUrl.searchParams.set("category", category);
      targetUrl.searchParams.set("page_size", "50");
      targetUrl.searchParams.set("page", String(currentPage));
      if (search) targetUrl.searchParams.set("search", search);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const response = await fetch(targetUrl.toString(), {
        headers,
        signal: controller.signal,
        cache: "no-store",
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        if (currentPage === 1) {
          return NextResponse.json(
            {
              connected: false,
              error: `Backend API responded with HTTP ${response.status}`,
              results: [],
            },
            { status: 200 }
          );
        }
        break;
      }

      const data = await response.json();
      const items: PublicDeviceVariantRaw[] = Array.isArray(data.results)
        ? data.results
        : Array.isArray(data)
        ? data
        : [];

      allResults = allResults.concat(items);
      totalCount = data.count || allResults.length;
      hasNext = Boolean(data.next);
      currentPage += 1;
    }

    return NextResponse.json({
      connected: true,
      count: totalCount,
      error: null,
      results: allResults,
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
