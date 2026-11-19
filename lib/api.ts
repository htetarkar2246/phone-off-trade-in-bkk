import type { IPhoneModel, TradeUpModel } from "./trade-in";
import type { IPadModel } from "./ipad-data";
import type { MacModel } from "./mac-data";
import type { WatchModel } from "./watch-data";

export interface ApiDeviceListResponse<T> {
  connected: boolean;
  error: string | null;
  results: T[];
}

export interface PortalConfig {
  deployment_code: string;
  deployment_name: string;
  business_unit_code: string;
  business_unit_name: string;
  currency: string;
  ceir_enabled: boolean;
  buyback_enabled: boolean;
  allowed_categories: string[];
  logo_url: string | null;
}

export interface ApiPortalResponse {
  connected: boolean;
  error: string | null;
  data: PortalConfig | null;
}

export interface TermsData {
  id: string;
  device_category: string;
  version: string;
  title: string;
  body: string;
  published_at?: string;
}

export interface ApiTermsResponse {
  connected: boolean;
  error: string | null;
  data: TermsData | null;
}

export interface EstimateResult {
  eligible: boolean;
  is_rejected: boolean;
  rejection_reasons: Array<{ code: string; message: string }>;
  assessment_version: string;
  currency: string;
  final_amount: string | null;
  estimate_token: string | null;
  estimate_token_expires_at: string | null;
  pricing_version: string;
}

export interface ApiEstimateResponse {
  connected: boolean;
  error: string | null;
  data: EstimateResult | null;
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

export async function fetchPortalConfig(): Promise<ApiPortalResponse> {
  try {
    const res = await fetch("/api/portal", { cache: "no-store" });
    const json = await res.json();
    return {
      connected: json.connected ?? false,
      error: json.error ?? null,
      data: json.data ?? null,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Network error";
    return {
      connected: false,
      error: `Portal API error (${msg})`,
      data: null,
    };
  }
}

export async function fetchTerms(category: string): Promise<ApiTermsResponse> {
  try {
    const res = await fetch(`/api/terms?category=${encodeURIComponent(category)}`, {
      cache: "no-store",
    });
    const json = await res.json();
    return {
      connected: json.connected ?? false,
      error: json.error ?? null,
      data: json.data ?? null,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Network error";
    return {
      connected: false,
      error: `Terms API error (${msg})`,
      data: null,
    };
  }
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

    const mapped: MacModel[] = data.results.map((item: RawDeviceItem) => {
      // Determine chip/processor accurately
      let chipset = item.chip || "";
      const textToSearch = `${item.model_name || ""} ${item.display_name || ""} ${item.specification_summary || ""}`;
      
      if (/m1\s*ultra/i.test(textToSearch)) chipset = "M1 Ultra";
      else if (/m1\s*max/i.test(textToSearch)) chipset = "M1 Max";
      else if (/m1\s*pro/i.test(textToSearch)) chipset = "M1 Pro";
      else if (/\bm1\b/i.test(textToSearch)) chipset = "M1";
      else if (/m2\s*ultra/i.test(textToSearch)) chipset = "M2 Ultra";
      else if (/m2\s*max/i.test(textToSearch)) chipset = "M2 Max";
      else if (/m2\s*pro/i.test(textToSearch)) chipset = "M2 Pro";
      else if (/\bm2\b/i.test(textToSearch)) chipset = "M2";
      else if (/m3\s*ultra/i.test(textToSearch)) chipset = "M3 Ultra";
      else if (/m3\s*max/i.test(textToSearch)) chipset = "M3 Max";
      else if (/m3\s*pro/i.test(textToSearch)) chipset = "M3 Pro";
      else if (/\bm3\b/i.test(textToSearch)) chipset = "M3";
      else if (/m4\s*max/i.test(textToSearch)) chipset = "M4 Max";
      else if (/m4\s*pro/i.test(textToSearch)) chipset = "M4 Pro";
      else if (/\bm4\b/i.test(textToSearch)) chipset = "M4";
      else if (/\bm5\b/i.test(textToSearch)) chipset = "M5";
      else if (/intel/i.test(textToSearch)) chipset = "Intel";
      else if (!chipset) chipset = "M1";

      return {
        id: String(item.id),
        modelNo: item.specification_summary || "",
        deviceName: item.model_name || "Mac",
        processor: item.chip || chipset,
        memory: item.ram_gb ? `${item.ram_gb}GB` : "",
        ssd: item.storage_label || "",
        chipset,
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
      };
    });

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
      caseSize: item.case_size_mm ? `${item.case_size_mm}mm` : (item.storage_label || ""),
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
    const res = await fetch("/api/upgrade-devices?category=iphone", {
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

/**
 * Normalizes assessment answers for Django PublicEstimateView.
 */
function buildAssessmentAnswers(
  category: "iphone" | "ipad" | "mac" | "watch",
  rawAnswers: Record<string, any>
): Record<string, unknown> {
  const cameraTestRaw = String(rawAnswers.cameraTest || rawAnswers.camera_test || "pass");
  let cameraTest = "pass";
  if (cameraTestRaw.includes("spot") || cameraTestRaw === "spots_with_working_functions") {
    cameraTest = "spots_with_working_functions";
  } else if (cameraTestRaw === "fail") {
    cameraTest = "fail";
  }

  const lcdRaw = String(rawAnswers.screenGlass || rawAnswers.lcd_condition || "grade_a");
  let lcdCondition = "grade_a";
  if (lcdRaw === "good" || lcdRaw === "grade_b") lcdCondition = "grade_b";
  else if (lcdRaw === "fair" || lcdRaw === "grade_c") lcdCondition = "grade_c";

  const bodyRaw = String(rawAnswers.bodyCondition || rawAnswers.body_condition || "grade_a");
  let bodyCondition = "grade_a";
  if (bodyRaw === "good" || bodyRaw === "grade_b") bodyCondition = "grade_b";
  else if (bodyRaw === "fair" || bodyRaw === "grade_c") bodyCondition = "grade_c";
  else if (bodyRaw === "damaged") bodyCondition = "damaged";

  const batteryHealth =
    typeof rawAnswers.batteryHealth === "number"
      ? rawAnswers.batteryHealth
      : typeof rawAnswers.battery_health === "number"
      ? rawAnswers.battery_health
      : 100;

  return {
    ceir_status: rawAnswers.ceir_status || "paid",
    battery_health: batteryHealth,
    camera_test: cameraTest,
    lcd_condition: lcdCondition,
    body_condition: bodyCondition,
    original_box: rawAnswers.box === "yes" || rawAnswers.original_box === "yes" ? "yes" : "no",
    original_cable: rawAnswers.cable === "yes" || rawAnswers.original_cable === "yes" ? "yes" : "no",
    liquid_indicator: rawAnswers.liquidIndicator === "red" || rawAnswers.liquid_indicator === "red" ? "red" : "white",
    unauthorized_repair: rawAnswers.repairHistory === "yes" || rawAnswers.unauthorized_repair === "yes" ? "yes" : "no",
    panic_code: rawAnswers.panicCode === "present" || rawAnswers.panic_code === "present" ? "present" : "none",
    touch_test: rawAnswers.touchScreen === "fail" || rawAnswers.touch_test === "fail" ? "fail" : "pass",
    multi_touch_test: rawAnswers.multiTouch === "fail" || rawAnswers.multi_touch_test === "fail" ? "fail" : "pass",
    light_leakage_test: rawAnswers.lightLeakage === "fail" || rawAnswers.light_leakage_test === "fail" ? "fail" : "pass",
    auto_brightness_true_tone_test: rawAnswers.autoBrightness === "fail" || rawAnswers.auto_brightness_true_tone_test === "fail" ? "fail" : "pass",
  };
}

/**
 * Submits trade-in condition assessment to backend /api/estimates
 */
export async function submitEstimate(
  category: "iphone" | "ipad" | "mac" | "watch",
  variantId: string,
  answers: Record<string, any>
): Promise<ApiEstimateResponse> {
  const assessmentVersion = `${category}-public-v1`;
  const normalizedAnswers = buildAssessmentAnswers(category, answers);

  try {
    const res = await fetch("/api/estimates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        variant_id: variantId,
        assessment_version: assessmentVersion,
        answers: normalizedAnswers,
      }),
      cache: "no-store",
    });

    const json = await res.json();
    if (!res.ok || !json.connected || !json.data) {
      return {
        connected: Boolean(json.connected),
        error: json.error || `Estimate calculation failed (HTTP ${res.status}).`,
        data: null,
      };
    }

    return {
      connected: true,
      error: null,
      data: json.data,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Network error";
    return {
      connected: false,
      error: `Failed to connect to estimate service (${msg}).`,
      data: null,
    };
  }
}
