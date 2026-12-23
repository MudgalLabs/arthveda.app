import { HISTORY_2025, HISTORY_2026 } from "@/lib/updates_history";

// One release post on /updates. The list is the timeline, newest first, and
// each entry renders at /updates/<slug>. Post bodies live in
// content/updates (UPDATE_BODIES), kept out of this file so the navbar dot
// can read the list without pulling every post into the client bundle.
//
// The slug is the URL the in-app "Product updates" notification links to
// (arthveda/api cmd/send_announcement) and the URL the social posts share, so
// never rename one after it has been sent.
//
// Two kinds share the timeline:
//   - "release" (the default): something shipped in the product.
//   - "journey": a milestone of the business itself (inception, open source,
//     first sale, customer counts). Told in the first person, styled apart on
//     the timeline and filterable, so a reader scanning for features is never
//     confused by them.
//
// Posts dated before /updates existed (2026-11-03) were backfilled on
// 2026-11-13 with their real ship dates from git, the prod invoice table and
// the LinkedIn posts of the time. They never get a notification or a social
// post: they are a late changelog, not news.
export type UpdateKind = "release" | "journey";

export type Update = {
    slug: string;
    // ISO date (YYYY-MM-DD) the release shipped.
    date: string;
    kind?: UpdateKind;
    title: string;
    // One or two sentences: the timeline card, the meta description and the
    // social preview text. Keep it under ~160 characters.
    summary: string;
    tags: string[];
    // Search terms for this post only (the site-wide list in app/layout.tsx is
    // about the product, not the release).
    keywords: string[];
    // A real screenshot of the feature, in /public. It is the post's hero, the
    // timeline thumbnail and the og:image, so a shared link previews with it.
    // Aim for about 1.9:1 (the og:image shape). Optional: journey posts have
    // nothing to screenshot, and a backfilled post about a feature whose UI
    // has since changed must not show today's UI as if it shipped that way.
    cover?: { src: string; width: number; height: number; alt: string };
    // The share card: the cover cut to 1200x630 JPG, the size LinkedIn, X,
    // WhatsApp and Discord all render without re-cropping, and light enough
    // that no scraper times out on it. Falls back to the site card (ogFor).
    og?: { src: string; width: number; height: number };
};

type Card = { src: string; width: number; height: number; alt: string };

const SITE_OG: Card = { src: "/images/og-image.jpg", width: 1200, height: 630, alt: "Trading OS · Arthveda" };

// The share card for a post: its own when it has one, else the site card.
export function ogFor(u: Update): Card {
    if (u.og) return { ...u.og, alt: u.cover?.alt ?? u.title };
    return SITE_OG;
}

export function kindOf(u: Update): UpdateKind {
    return u.kind ?? "release";
}

const ENTRIES: Update[] = [
    {
        slug: "day-journal",
        date: "2026-12-25",
        title: "Day journal: your plan, your review and your trades on one page",
        summary:
            "Write your plan before the open and your review after the close, next to the trades you took that day. Every date gets its own page.",
        tags: ["Journal"],
        keywords: [
            "daily trading journal",
            "trading diary",
            "day trading journal",
            "pre-market plan journal",
            "post-market review",
            "trading journal with calendar",
            "trading journal India",
            "Arthveda day journal",
        ],
        cover: {
            src: "/images/updates/day-journal-cover.png",
            width: 2904,
            height: 1508,
            alt: "Arthveda's Day journal on one date: the month's days with their P&L on the left, a morning plan and an evening review in the middle, and the day's trades on the right",
        },
        og: { src: "/images/updates/day-journal-og.jpg", width: 1200, height: 630 },
    },
    {
        slug: "us-options",
        date: "2026-12-23",
        title: "Log US options: 571 stocks and ETFs, plus SPX and NDX",
        summary:
            "Log options on NVDA, TSLA, SPY and 568 more US stocks and ETFs, plus SPX and NDX index options. Type NVDA 180 CALL and pick the contract.",
        tags: ["Journal", "F&O"],
        keywords: [
            "US options trading journal",
            "options trading journal",
            "SPX options journal",
            "SPXW 0DTE trading journal",
            "NDX options journal",
            "log options trades",
            "NVDA options trade log",
            "Arthveda US options",
        ],
        cover: {
            src: "/images/updates/us-options-cover.png",
            width: 2871,
            height: 1512,
            alt: "Arthveda's Symbol search with NVDA 180 CALL typed in, listing NVIDIA 180 call contracts by expiry",
        },
        og: { src: "/images/updates/us-options-og.jpg", width: 1200, height: 630 },
    },
    {
        slug: "chart-timeframes",
        date: "2026-12-21",
        title: "Seven timeframes on every stock chart",
        summary:
            "Read any stock from 1 minute to 1 month without leaving Arthveda. 1m, 5m, 15m, 1h, D, W and M on the screener, watchlists and symbol pages.",
        tags: ["Discover", "Charts"],
        keywords: [
            "multi timeframe stock chart",
            "intraday chart NSE stocks",
            "5 minute chart Indian stocks",
            "15 minute chart",
            "weekly stock chart",
            "monthly stock chart",
            "stock screener with intraday charts",
            "Arthveda charts",
        ],
        cover: {
            src: "/images/updates/chart-timeframes-cover.png",
            width: 2972,
            height: 1564,
            alt: "Infosys on a 15 minute chart in Arthveda, with a timeframe row above the candles: 1m, 5m, 15m, 1h, D, W and M",
        },
        og: { src: "/images/updates/chart-timeframes-og.jpg", width: 1200, height: 630 },
    },
    {
        // The cover uses IBKR's official logo (their brand page asks for
        // permission for this use; used knowingly, see
        // arthveda/docs/ibkr_integration.md). "Works with", never "x": IBKR
        // is not a partner.
        slug: "interactive-brokers",
        date: "2026-11-18",
        title: "Interactive Brokers: Import and Sync your US trades",
        summary:
            "Import or Sync your US stock and ETF trades from Interactive Brokers, with no daily login and IBKR's own commissions on every trade.",
        tags: ["Journal", "Brokers"],
        keywords: [
            "Interactive Brokers trading journal",
            "IBKR trading journal",
            "IBKR Flex Query import",
            "IBKR Flex Web Service",
            "import Interactive Brokers trades",
            "US stock trading journal",
            "trading journal USD INR",
            "Arthveda Interactive Brokers",
        ],
        cover: {
            src: "/images/updates/interactive-brokers-cover.png",
            width: 3440,
            height: 1810,
            alt: "The Arthveda and IBKR logos side by side with a two-way arrow: Now works with Interactive Brokers, US stocks and ETFs, Import and Sync",
        },
        og: { src: "/images/updates/interactive-brokers-og.jpg", width: 1200, height: 630 },
    },
    {
        slug: "stats-over-time",
        date: "2026-11-12",
        title: "Your stats have a timeline now",
        summary:
            "Win rate, Expectancy, Profit Factor and Avg Win/Loss can now show period by period as a bar or line chart, not just one number for the range.",
        tags: ["Journal", "Dashboard"],
        keywords: [
            "win rate by month",
            "win rate over time chart",
            "trading win rate chart",
            "profit factor over time",
            "expectancy by month trading",
            "average win loss ratio chart",
            "trading journal dashboard charts",
            "track trading performance over time",
            "Arthveda dashboard",
        ],
        cover: {
            src: "/images/updates/stats-over-time-cover.png",
            width: 2972,
            height: 1532,
            alt: "The Win rate widget as a monthly line chart from May to November 2026: 33% in May, up to 75% in June, down to 33% in August and up to 83% in November",
        },
        og: { src: "/images/updates/stats-over-time-og.jpg", width: 1200, height: 630 },
    },
    {
        slug: "compare-symbols",
        date: "2026-11-05",
        title: "Compare: up to 5 symbols on one chart",
        summary:
            "Stock vs stock, stock vs sector, index vs index: put up to five symbols on one chart and see who really led over any period you pick.",
        tags: ["Discover", "Charts"],
        keywords: [
            "compare stocks chart",
            "compare two stocks chart",
            "compare stock with sector index",
            "compare indices chart",
            "stock vs Nifty IT chart",
            "relative performance stock vs index",
            "rebased percentage chart",
            "NSE sector index comparison",
            "stock vs S&P 500 chart",
            "Arthveda Compare",
        ],
        cover: {
            src: "/images/updates/compare-symbols-cover.png",
            width: 2972,
            height: 1510,
            alt: "TCS compared with the Nifty IT index on Arthveda: TCS +11.18% against Nifty IT +10.33%, both lines starting from 0%",
        },
        og: { src: "/images/updates/compare-symbols-og.jpg", width: 1200, height: 630 },
    },
    {
        slug: "benchmark-widget",
        date: "2026-11-03",
        title: "Benchmark: did you beat the index?",
        summary:
            "A new dashboard widget that plots your return against Nifty 50, S&P 500 and six more indices over the same period, net of charges.",
        tags: ["Journal", "Dashboard"],
        keywords: [
            "benchmark trading performance",
            "compare trading returns with Nifty 50",
            "trading journal vs index",
            "did I beat the market",
            "time-weighted return trading",
            "Nifty 50 vs portfolio",
            "S&P 500 benchmark trading journal",
            "Arthveda Benchmark widget",
        ],
        cover: {
            src: "/images/updates/benchmark-widget-cover.png",
            width: 2848,
            height: 1492,
            alt: "The Benchmark widget: your return against Nifty 50, Nifty Midcap 150 and S&P 500, all starting from 0%",
        },
        og: { src: "/images/updates/benchmark-widget-og.jpg", width: 1200, height: 630 },
    },
    ...HISTORY_2026,
    ...HISTORY_2025,
];

// Newest first, always: the navbar dot and the timeline both read UPDATES[0]
// as the latest, so order comes from the dates, never from where an entry
// sits in the source.
export const UPDATES: Update[] = [...ENTRIES].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export function getUpdate(slug: string): Update | undefined {
    return UPDATES.find((u) => u.slug === slug);
}

// How long the newest post counts as news for a browser that has never opened
// /updates (the navbar dot, lib/updates_seen.ts). "New" is date-bounded.
const NEW_FOR_DAYS = 30;

export function latestNewUpdate(now: Date = new Date()): Update | undefined {
    const u = UPDATES[0];
    if (!u) return undefined;
    const age = (now.getTime() - new Date(`${u.date}T00:00:00Z`).getTime()) / 86_400_000;
    return age <= NEW_FOR_DAYS ? u : undefined;
}

export function formatUpdateDate(iso: string): string {
    return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}
