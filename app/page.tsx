import type { Metadata } from "next";
import { TradeInCalculator } from "@/components/trade-in/TradeInCalculator";

export const metadata: Metadata = {
  title: "iPhone Trade-in Calculator | Phone OFF",
  description: "Get an instant estimate for your iPhone trade-in value at Phone OFF.",
};

export default function Home() {
  return <TradeInCalculator />;
}
