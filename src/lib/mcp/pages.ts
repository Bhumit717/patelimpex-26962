// Static index of the Patel Impex public site pages.
export const SITE_URL = "https://patelimpex.com";

export type SitePage = { route: string; title: string };

export const SITE_PAGES: SitePage[] = [
  {
    "route": "/about",
    "title": "About us"
  },
  {
    "route": "/careers",
    "title": "Careers"
  },
  {
    "route": "/contact",
    "title": "Contact"
  },
  {
    "route": "/delivery-shipping-policy",
    "title": "Delivery & Shipping Policy"
  },
  {
    "route": "/",
    "title": "Patel Impex | One operator every leg of the journey"
  },
  {
    "route": "/what-we-serve",
    "title": "What we serve? | Patel Impex"
  },
  {
    "route": "/insights",
    "title": "Insights"
  },
  {
    "route": "/payment-policy",
    "title": "Payment Policy"
  },
  {
    "route": "/privacy-policy",
    "title": "Privacy Policy"
  },
  {
    "route": "/qhse",
    "title": "QHSE"
  },
  {
    "route": "/refund-returns-policy",
    "title": "Refund & Returns Policy"
  },
  {
    "route": "/services",
    "title": "Services"
  },
  {
    "route": "/terms-conditions",
    "title": "Terms & Conditions"
  },
  {
    "route": "/ai-news/global",
    "title": "Patel Impex"
  },
  {
    "route": "/insights/cost-optimised-and-speed-to-market-import-program-for-new-truck-launch-in-australia",
    "title": "Cost-Optimised and Speed to market Import Program for New Truck Launch in Australia"
  },
  {
    "route": "/insights/global-shipping-rates-soar-as-retailers-race-to-beat-looming-tariffs",
    "title": "Global shipping rates soar as retailers race to beat looming tariffs"
  },
  {
    "route": "/insights/grid-scale-battery-project-logistics-delivery-for-renewable-energy-infrastructure",
    "title": "Grid-Scale Battery Project Logistics Delivery for Renewable Energy Infrastructure"
  },
  {
    "route": "/insights/major-fleet-wide-fuel-efficiency-agreement-signals-ongoing-focus-on-shipping-performance-and-decarbonisation",
    "title": "Major Fleet-Wide Fuel Efficiency Agreement Signals Ongoing Focus on Shipping Performance and Decarbonisation"
  },
  {
    "route": "/insights/reduced-import-delays-storage-costs-across-700-containers",
    "title": "Reduced Import Delays & Storage Costs Across 700+ Containers"
  },
  {
    "route": "/insights/south-east-asia-now-making-the-rates-running",
    "title": "South East Asia Now Making the Rates Running"
  },
  {
    "route": "/insights/time-critical-oversized-sewer-tank-delivery-to-residential-estate-development",
    "title": "Time-Critical Oversized Sewer Tank Delivery to Residential Estate Development"
  },
  {
    "route": "/insights/typhoon-rips-roofs-off-buildings-and-floods-southern-china",
    "title": "Typhoon Rips Roofs Off Buildings and Floods Southern China"
  },
  {
    "route": "/insights/typhoon-signal-unlikely-in-hong-kong-this-weekend-as-flights-to-japan-cancelled",
    "title": "Typhoon Signal Unlikely in Hong Kong This Weekend as Flights to Japan Cancelled"
  },
  {
    "route": "/insights/us-announces-new-tariffs-on-more-than-60-trading-partners",
    "title": "US Announces New Tariffs on More Than 60 Trading Partners"
  }
] as const;
