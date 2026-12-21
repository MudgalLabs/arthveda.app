import type { ReactNode } from "react";

import { GetStarted } from "@/components/get_started";
import { SYMBOLS_URL } from "@/lib/links";

// Release post: timeframes on the discovery charts (screener, watchlist, symbol
// page). Facts follow arthveda/docs/discovery_timeframes.md; keep them in step
// if the look-backs or the free / Pro split change.

const H2 = ({ children }: { children: ReactNode }) => (
    <h2 className="mt-12 font-heading text-[24px] font-medium leading-snug tracking-[-0.01em] text-text-primary">
        {children}
    </h2>
);

const P = ({ children }: { children: ReactNode }) => (
    <p className="mt-4 font-content text-[16px] leading-[1.7] text-text-muted">{children}</p>
);

const Strong = ({ children }: { children: ReactNode }) => (
    <strong className="font-medium text-text-primary">{children}</strong>
);

const TIMEFRAMES = [
    { name: "1m", reach: "The last 7 days" },
    { name: "5m and 15m", reach: "About the last 2 months" },
    { name: "1h", reach: "About the last 2 years" },
    { name: "D, W and M", reach: "The stock's full daily history on Arthveda" },
];

export default function ChartTimeframes() {
    return (
        <>
            <P>
                A daily chart tells you what a stock is doing. It does not tell
                you where the bigger trend stands, or what happened inside
                today&apos;s candle. Until now, answering either meant opening
                another charting tab. Now you can switch between{" "}
                <Strong>1m, 5m, 15m, 1h, D, W and M</Strong> right on the chart
                in front of you.
            </P>
            <P>
                It works in the three places you look for trades: the{" "}
                <Strong>screener</Strong>, your <Strong>watchlists</Strong> and
                every <Strong>symbol page</Strong>, for Indian and US stocks.
            </P>

            <H2>Switch in one click</H2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 font-content text-[16px] leading-[1.7] text-text-muted">
                <li>Open a stock from a screener, a watchlist or its symbol page.</li>
                <li>Pick a timeframe from the row at the top of the chart.</li>
                <li>
                    Your indicators come along, so the same moving averages are
                    there on every timeframe.
                </li>
            </ol>

            <H2>One way to use it</H2>
            <P>
                <Strong>Start wide.</Strong> Run a screener and flip through the
                results on W. The chart stays on W as you move, so you can
                judge the trend of one stock after another.
            </P>
            <P>
                <Strong>Then go close.</Strong> When a stock earns a second
                look, drop to 1h or 15m to see how price behaves around your
                level. Moving to the next stock brings you back to D, ready for
                a fresh look.
            </P>

            <H2>How far back each one goes</H2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {TIMEFRAMES.map((t) => (
                    <div key={t.name} className="rounded-lg border border-white/[0.10] bg-surface-1/40 px-5 py-4">
                        <div className="font-heading text-[14px] font-medium text-text-primary">{t.name}</div>
                        <div className="mt-1 font-content text-[14px] leading-[1.6] text-text-muted">{t.reach}</div>
                    </div>
                ))}
            </div>

            <H2>Good to know</H2>
            <P>
                <Strong>D, W and M are free.</Strong> The intraday timeframes
                (1m, 5m, 15m and 1h) are part of Arthveda Pro, and they are
                included in the free trial.
            </P>
            <P>
                <Strong>The link keeps the timeframe.</Strong> Copy a symbol
                page&apos;s address while you are on W and whoever opens it
                sees the weekly chart.
            </P>
            <P>
                <Strong>Some symbols have no intraday data.</Strong> MCX
                commodities and a few indices show D, W and M only. Intraday
                prices can also run slightly behind your broker&apos;s
                terminal.
            </P>
            <P>
                <Strong>Drawings live on D.</Strong> Draw your levels on the
                daily chart, where they are saved for that stock.
            </P>

            <div className="mt-12">
                <GetStarted label="Open a weekly chart" href={`${SYMBOLS_URL}/RELIANCE?tf=1w`} />
            </div>
        </>
    );
}
