import type { IPhoneModel, TradeUpModel } from "./trade-in";
import type { IPadModel } from "./ipad-data";
import type { MacModel } from "./mac-data";
import type { WatchModel } from "./watch-data";

export interface ApiDeviceListResponse<T> {
  connected: boolean;
  error: string | null;
  results: T[];
}

interface RawDeviceItem {
  id: string;
  model_id?: string;
  model_name?: string;
  device_type?: string;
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

export async function fetchIPhoneModels(): Promise<ApiDeviceListResponse<IPhoneModel>> {
  try {
    const res = await fetch("/api/devices?category=iphone", {
      cache: "no-store",
    });
    const data = await res.json();
    if (!data.connected || !Array.isArray(data.results)) {
      return {
        connected: false,
        error: data.error || "No API connected. Unable to fetch iPhone models.",
        results: [],
      };
    }

    const mapped: IPhoneModel[] = data.results.map((item: RawDeviceItem) => ({
      id: String(item.id),
      label:
        item.display_name ||
        `${item.model_name || "iPhone"} ${item.storage_label || ""}`.trim(),
      series: item.model_name || "iPhone",
      storage: item.storage_label || "",
      baseValue: typeof item.base_price === "number" ? item.base_price : 0,
    }));

    return {
      connected: true,
      error: null,
      results: mapped,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Network error";
    return {
      connected: false,
      error: `No API connected (${msg}).`,
      results: [],
    };
  }
}

export async function fetchIPadModels(): Promise<ApiDeviceListResponse<IPadModel>> {
  try {
    const res = await fetch("/api/devices?category=ipad", {
      cache: "no-store",
    });
    const data = await res.json();
    if (!data.connected || !Array.isArray(data.results)) {
      return {
        connected: false,
        error: data.error || "No API connected. Unable to fetch iPad models.",
        results: [],
      };
    }

    const mapped: IPadModel[] = data.results.map((item: RawDeviceItem) => ({
      id: String(item.id),
      modelName: item.model_name || "iPad",
      storage: item.storage_label || "",
      connectivity: item.connectivity || "WiFi",
      label:
        item.display_name ||
        `${item.model_name || "iPad"} ${item.storage_label || ""}`.trim(),
      basePrice: typeof item.base_price === "number" ? item.base_price : 0,
      maxDeduction: 0,
      lcdGood: 0,
      lcdFair: 0,
      bodyGood: 0,
      bodyFair: 0,
      noBox: 0,
      noCable: 0,
      noAdapter: 0,
      sortOrder: item.sort_order || 0,
    }));

    return {
      connected: true,
      error: null,
      results: mapped,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Network error";
    return {
      connected: false,
      error: `No API connected (${msg}).`,
      results: [],
    };
  }
}

export async function fetchMacModels(): Promise<ApiDeviceListResponse<MacModel>> {
  try {
    const res = await fetch("/api/devices?category=mac", {
      cache: "no-store",
    });
    const data = await res.json();
    if (!data.connected || !Array.isArray(data.results)) {
      return {
        connected: false,
        error: data.error || "No API connected. Unable to fetch Mac models.",
        results: [],
      };
    }

    const mapped: MacModel[] = data.results.map((item: RawDeviceItem) => ({
      id: String(item.id),
      modelNo: item.specification_summary || "",
      deviceName: item.model_name || "Mac",
      processor: item.chip || "",
      memory: item.ram_gb ? `${item.ram_gb}GB` : "",
      ssd: item.storage_label || "",
      chipset: item.chip || "M1",
      label: item.display_name || item.model_name || "Mac",
      basePrice: typeof item.base_price === "number" ? item.base_price : 0,
      maxDeduction: 0,
      lcdGood: 0,
      lcdFair: 0,
      lcdAssemblyGood: 0,
      lcdAssemblyFair: 0,
      trackpadGood: 0,
      trackpadFair: 0,
      palmrestGood: 0,
      palmrestFair: 0,
      keyboardGood: 0,
      keyboardFair: 0,
      bodyGood: 0,
      bodyFair: 0,
      bodyAssemblyGood: 0,
      bodyAssemblyFair: 0,
      batteryGood: 0,
      batteryFair: 0,
      noBox: 0,
      noAdapter: 0,
      noCable: 0,
    }));

    return {
      connected: true,
      error: null,
      results: mapped,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Network error";
    return {
      connected: false,
      error: `No API connected (${msg}).`,
      results: [],
    };
  }
}

export async function fetchWatchModels(): Promise<ApiDeviceListResponse<WatchModel>> {
  try {
    const res = await fetch("/api/devices?category=watch", {
      cache: "no-store",
    });
    const data = await res.json();
    if (!data.connected || !Array.isArray(data.results)) {
      return {
        connected: false,
        error: data.error || "No API connected. Unable to fetch Apple Watch models.",
        results: [],
      };
    }

    const mapped: WatchModel[] = data.results.map((item: RawDeviceItem) => ({
      id: String(item.id),
      name: item.display_name || item.model_name || "Apple Watch",
      series: item.model_name || "Series",
      caseSize: item.case_size_mm ? `${item.case_size_mm}mm` : "",
      connectivity: (item.connectivity?.toUpperCase() === "CELLULAR"
        ? "Cellular"
        : "GPS") as "GPS" | "Cellular",
      basePrice: typeof item.base_price === "number" ? item.base_price : 0,
      maxDeduction: 0,
      batteryServiceFee: 0,
      sortOrder: item.sort_order || 0,
    }));

    return {
      connected: true,
      error: null,
      results: mapped,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Network error";
    return {
      connected: false,
      error: `No API connected (${msg}).`,
      results: [],
    };
  }
}

export async function fetchUpgradeModels(): Promise<ApiDeviceListResponse<TradeUpModel>> {
  try {
    const res = await fetch("/api/devices?category=iphone&upgrade=true", {
      cache: "no-store",
    });
    const data = await res.json();
    if (!data.connected || !Array.isArray(data.results)) {
      return {
        connected: false,
        error: data.error || "No API connected.",
        results: [],
      };
    }

    const mapped: TradeUpModel[] = data.results.map((item: RawDeviceItem) => ({
      id: String(item.id),
      label: item.display_name || item.model_name || "iPhone",
      priceMmk: typeof item.base_price === "number" ? item.base_price : 0,
    }));

    return {
      connected: true,
      error: null,
      results: mapped,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Network error";
    return {
      connected: false,
      error: `No API connected (${msg}).`,
      results: [],
    };
  }
}
