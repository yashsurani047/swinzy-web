export type SideId = "customer" | "partner" | "delivery";

export interface SideScreen {
  src: string;
  label: string;
  caption: string;
}

export interface EcosystemSide {
  id: SideId;
  step: string;
  tabLabel: string;
  badge: string;
  appName: string;
  headline: string;
  description: string;
  highlights: { title: string; detail: string }[];
  screens: SideScreen[];
  ctaLabel: string;
  ctaHref: string;
  accentClass: string;
  softBgClass: string;
}

export const ECOSYSTEM_SIDES: EcosystemSide[] = [
  {
    id: "customer",
    step: "01",
    tabLabel: "Customer App",
    badge: "For Customers",
    appName: "Swinzy App",
    headline: "Order daily tiffin or book dining passes in one tap",
    description:
      "Built for students, working professionals, and families. Search verified home kitchens within 1–10 km or switch to Dining mode to book restaurant passes with Regular, Swaminarayan, or Jain preparation.",
    highlights: [
      {
        title: "Tiffin & Dining Modes",
        detail: "Switch between daily home-cooked tiffin delivery and restaurant dining passes from the home screen.",
      },
      {
        title: "Regular, Swaminarayan & Jain",
        detail: "Select your exact dietary preparation while adding meals or subscribing for 1 day to 1 year.",
      },
      {
        title: "QR & OTP Dining Passes",
        detail: "Book 1-day, 1-month, 6-month, or 1-year passes for Lunch, Dinner, or both with instant pass access.",
      },
      {
        title: "Exact Pin & Razorpay",
        detail: "Drop an exact map delivery pin, add extras like Chaas or Dahi, and pay securely via Razorpay.",
      },
    ],
    screens: [
      { src: "home", label: "Home", caption: "Browse nearby kitchens and daily specials" },
      { src: "km", label: "Search by range", caption: "Filter kitchens within 1–10 km" },
      { src: "menu", label: "Kitchen menu", caption: "Lunch & dinner menus with extras" },
      { src: "prep", label: "Meal types", caption: "Regular, Swaminarayan & Jain options" },
      { src: "dpass", label: "Dining pass", caption: "Flexible 1-day to 1-year dining passes" },
      { src: "dhome", label: "Dining mode", caption: "Discover top restaurants for daily dining" },
      { src: "bill", label: "Cart & bill", caption: "Clear itemised bill and add-ons" },
      { src: "checkout", label: "Checkout", caption: "Fast, secure Razorpay checkout" },
    ],
    ctaLabel: "Download Customer App",
    ctaHref: "#plans",
    accentClass: "text-brand",
    softBgClass: "bg-brand-soft",
  },
  {
    id: "partner",
    step: "02",
    tabLabel: "Kitchen & Dining Partner",
    badge: "For Kitchens & Restaurants",
    appName: "Swinzy Partner App",
    headline: "Manage tiffins, dining menus, subscriptions & live orders",
    description:
      "A complete command centre for home kitchens, tiffin services, and restaurants. Track all-time and daily earnings, monitor Lunch and Dinner production, publish discounted dishes, and handle live order queues in real time.",
    highlights: [
      {
        title: "Live Earnings & Meal Summary",
        detail: "See total & today's revenue, active subscriptions, paused plans, and Lunch/Dinner production completion at a glance.",
      },
      {
        title: "Live Order Queue & Alerts",
        detail: "Switch between incoming Requests and Running orders (#ORD) with instant push notifications for every order.",
      },
      {
        title: "Menu, Offers & Service Options",
        detail: "Add Lunch/Dinner items with offer pricing, discount badges, Safe Pickup, Home Delivery, or Allow Subscription.",
      },
      {
        title: "Master Add-ons & Verified Profile",
        detail: "Attach Curd (Dahi) or Masala Chaas extras from the Master Catalog, verify documents, and manage schedules.",
      },
    ],
    screens: [
      {
        src: "partner-dashboard",
        label: "Partner Dashboard",
        caption: "ON DUTY toggle, total & today's earnings, active subs, and Lunch/Dinner production summary",
      },
      {
        src: "partner-orders",
        label: "Live Order Queue",
        caption: "Manage incoming Requests and Running orders with Preparing status and order totals",
      },
      {
        src: "partner-food-list",
        label: "My Food List",
        caption: "Verified Lunch & Dinner dishes with star ratings, offer prices, and discount badges",
      },
      {
        src: "partner-add-food",
        label: "Add New Food Item",
        caption: "Configure pricing, Safe Pickup, Home Delivery, Subscriptions, and Master Catalog add-ons",
      },
      {
        src: "partner-drawer",
        label: "Partner Navigation",
        caption: "Quick access to Order History, Daily Meal Schedule, Verified Documents, Reviews & Earnings",
      },
      {
        src: "partner-notifications",
        label: "Order & Safety Alerts",
        caption: "Real-time dashboard alerts for incoming orders and kitchen hygiene standards",
      },
      {
        src: "partner-profile",
        label: "Verified Profile",
        caption: "100% completed Tiffin & Restaurant Partner profile with cover photo and business details",
      },
    ],
    ctaLabel: "Partner Your Kitchen or Restaurant",
    ctaHref: "/partner",
    accentClass: "text-leaf",
    softBgClass: "bg-leaf-soft",
  },
  {
    id: "delivery",
    step: "03",
    tabLabel: "Delivery Partner",
    badge: "For Riders & Fleet",
    appName: "Swinzy Delivery App",
    headline: "Auto-dispatched tiffin runs sorted by nearest GPS route",
    description:
      "Designed for speed and zero confusion during busy Lunch and Dinner peaks. Riders go on duty with one tap, receive orders automatically when kitchens mark them 'Out for Delivery', and deliver along the shortest GPS path.",
    highlights: [
      {
        title: "One-Tap Start Duty",
        detail: "Toggle ON DUTY with live shift chips tracking Active, Out for Delivery, and Done counts.",
      },
      {
        title: "Automatic Kitchen Dispatch",
        detail: "As soon as a kitchen marks an order 'Out for Delivery', it pops into your Active tab automatically.",
      },
      {
        title: "Nearest GPS Route Sorting",
        detail: "Queued tiffins and meals are sorted by your nearest GPS route to save fuel and time.",
      },
      {
        title: "Completed Runs & Rider Profile",
        detail: "Review Delivered counts, linked kitchen/partner details, service location, and Today's Deliveries.",
      },
    ],
    screens: [
      {
        src: "delivery-splash",
        label: "Swinzy Delivery",
        caption: "Dedicated Swinzy Delivery Rider & Partner App built for fast tiffin handoffs",
      },
      {
        src: "delivery-home",
        label: "Active Dispatch Queue",
        caption: "START DUTY control, live Active / Out for Delivery / Done pills, and GPS-sorted deliveries",
      },
      {
        src: "delivery-profile",
        label: "Rider & Kitchen Profile",
        caption: "Verified Swinzy Partner Account with owner, kitchen, location, and Today's Deliveries",
      },
    ],
    ctaLabel: "Join as a Delivery Partner",
    ctaHref: "/partner#apply",
    accentClass: "text-amber-700",
    softBgClass: "bg-amber-50",
  },
];

export const PARTNER_SCREENS = ECOSYSTEM_SIDES[1].screens;
export const DELIVERY_SCREENS = ECOSYSTEM_SIDES[2].screens;
