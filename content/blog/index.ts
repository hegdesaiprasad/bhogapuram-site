import type { Post } from "@/lib/blog-types";

import * as whyBhogapuram from "./why-bhogapuram-real-estate-growth-corridor";
import * as landRush from "./bhogapuram-land-rush-real-estate-corridor";
import * as connectingBhogapuram from "./connecting-bhogapuram-north-andhra-transit-network";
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
import * as flightsFrom from "./flights-from-bhogapuram-airport";
import * as airportCode from "./bhogapuram-airport-code";
import * as vizagDistance from "./bhogapuram-airport-to-vizag-distance";
import * as openingDate from "./bhogapuram-airport-opening-date";
import * as startedYear from "./bhogapuram-airport-started-in-which-year";
import * as wikipedia from "./bhogapuram-airport-wikipedia";
import * as whichDistrict from "./bhogapuram-airport-which-district";
import * as airportDistance from "./bhogapuram-airport-distance";
import * as isStarted from "./is-bhogapuram-airport-started";
import * as whereSituated from "./where-is-bhogapuram-airport-situated";
import * as whichCity from "./which-city-is-near-to-bhogapuram-airport";
import * as whichAirlines from "./which-airlines-offer-flights-from-bhogapuram-airport";
import * as internationalFlights from "./international-flights-from-bhogapuram-airport";
import * as firstFlight from "./bhogapuram-airport-first-flight";
import * as pinCode from "./bhogapuram-airport-pin-code-address";

const modules = [
  whyBhogapuram,
  landRush,
  connectingBhogapuram,
  flightsFrom,
  airportCode,
  vizagDistance,
  openingDate,
  startedYear,
  wikipedia,
  whichDistrict,
  airportDistance,
  isStarted,
  whereSituated,
  whichCity,
  whichAirlines,
  internationalFlights,
  firstFlight,
  pinCode,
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
