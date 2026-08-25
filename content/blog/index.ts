import type { Post } from "@/lib/blog-types";

import * as inauguration from "./bhogapuram-airport-inauguration-pm-modi";
import * as airportGuide from "./asr-international-airport-complete-guide";
import * as flights from "./bhogapuram-airport-flights-vtz-code-shift";
import * as howToReach from "./how-to-reach-bhogapuram-airport-from-visakhapatnam";
import * as hotels from "./hotels-near-bhogapuram-airport";
import * as landPrices from "./bhogapuram-land-plot-prices-investment-guide";
import * as legalChecklist from "./buying-plots-in-bhogapuram-legal-checklist";
import * as reBefore from "./bhogapuram-real-estate-before-airport";
import * as reAfter from "./bhogapuram-real-estate-after-airport";
import * as touristPlaces from "./tourist-places-near-bhogapuram-airport";
import * as alluri from "./who-was-alluri-sitarama-raju";
import * as aerotropolis from "./bhogapuram-aerotropolis-jobs-economic-impact";

const modules = [
  inauguration,
  airportGuide,
  flights,
  howToReach,
  hotels,
  reAfter,
  reBefore,
  landPrices,
  legalChecklist,
  touristPlaces,
  alluri,
  aerotropolis,
];

export const posts: Post[] = modules.map((mod) => ({
  ...mod.meta,
  Body: mod.default,
  BodyTe: "BodyTe" in mod ? (mod.BodyTe as Post["BodyTe"]) : undefined,
}));
