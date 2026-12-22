import type { ReactNode } from "react";

import { GetStarted } from "@/components/get_started";
import { NEW_TRADE_URL } from "@/lib/links";

// Release post: US stock, ETF and index options in the trade form. Facts follow
// arthveda/docs/us_options.md (counts from the prod sync of 2026-12-22); keep
// them in step if the underlyings, the index roots or the sync time change.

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

const Code = ({ children }: { children: ReactNode }) => (
    <code className="rounded bg-surface-1/60 px-1.5 py-0.5 font-numeric text-[14px] text-text-primary">{children}</code>
);

const SEARCHES = [
    { query: "NVDA", finds: "NVIDIA's nearest expiry, strikes closest to the price first" },
    { query: "NVDA 180 CALL", finds: "The 180 call on every upcoming expiry" },
    { query: "TESLA 23 Dec 400 PUT", finds: "Company names work too, with an exact date" },
    { query: "SPXW 6000 PUT", finds: "S&P 500 weeklies and dailies" },
    { query: "NDX 21000 CALL", finds: "Nasdaq-100 options, monthly and weekly" },
    { query: "NVDA261223C00180000", finds: "A contract code pasted from your broker" },
];

export default function USOptions() {
    return (
        <>
            <P>
                US traders on Arthveda could log stocks and ETFs, but not the
                options many of them actually trade. Now you can log options on{" "}
                <Strong>571 US stocks and ETFs</Strong>, from NVDA and TSLA to
                SPY and QQQ, plus the two biggest index options,{" "}
                <Strong>SPX and NDX</Strong>.
            </P>
            <P>
                That is over <Strong>700,000 live contracts</Strong>, refreshed
                every weekday morning before the US market opens, so a weekly
                listed today is there when you log it.
            </P>

            <H2>Log one in seconds</H2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 font-content text-[16px] leading-[1.7] text-text-muted">
                <li>Open a new trade and type the stock, like NVDA.</li>
                <li>
                    Pick the contract from the list. It reads the way you think
                    of it: <Code>NVDA 23 Dec 26 180 CALL</Code>.
                </li>
                <li>
                    Enter your executions in shares: 1 contract is 100 shares.
                    The trade is in USD, with the value in your home currency
                    right under Net PnL.
                </li>
            </ol>

            <H2>Search the way you think</H2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {SEARCHES.map((s) => (
                    <div key={s.query} className="rounded-lg border border-white/[0.10] bg-surface-1/40 px-5 py-4">
                        <div className="font-numeric text-[14px] font-medium text-text-primary">{s.query}</div>
                        <div className="mt-1 font-content text-[14px] leading-[1.6] text-text-muted">{s.finds}</div>
                    </div>
                ))}
            </div>

            <H2>Good to know</H2>
            <P>
                <Strong>SPX and SPXW are different contracts.</Strong> SPX is
                the monthly that settles at the open, SPXW the weeklies and
                dailies that settle at the close (NDX and NDXP work the same
                way). They can share a date and strike, so each contract keeps
                its own name. Search SPX to see both, or SPXW for the weeklies.
            </P>
            <P>
                <Strong>Your trade sits on the stock.</Strong> The trade page
                charts the underlying, and the option shows up on the stock&apos;s
                symbol page with the rest of your trades in it.
            </P>
            <P>
                <Strong>Expired contracts stay linked.</Strong> An option drops
                out of search once it expires, but trades on it keep their name
                and their link to the stock.
            </P>
            <P>
                <Strong>Logged by hand for now.</Strong> Interactive Brokers
                imports still bring in stocks and ETFs only. Logging trades is
                part of Arthveda Pro, and it is included in the free trial.
            </P>

            <div className="mt-12">
                <GetStarted label="Log a US option" href={NEW_TRADE_URL} />
            </div>
        </>
    );
}
