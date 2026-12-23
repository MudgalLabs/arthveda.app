import { GetStarted } from "@/components/get_started";
import { H2, P, Strong, UL } from "@/content/updates/prose";
import { DAY_JOURNAL_URL } from "@/lib/links";

// Release post: the day journal. Facts follow arthveda/docs/day_journal.md;
// keep them in step if the page, the Calendar link or who can write changes.

export default function DayJournal() {
    return (
        <>
            <P>
                A trade note explains one trade. It has no room for the rest of the day: what you planned before the
                open, why you sat out, or how one bad trade led to three more. <Strong>Day journal</Strong> is the place
                for that. Every date gets its own page, with your words next to the trades you took.
            </P>

            <H2>Plan before, review after</H2>
            <P>
                Write as many entries in a day as you like. Each keeps its own time, so the 4:10 PM review sits below the
                8:52 AM plan instead of replacing it. Reading the two together shows you whether you followed your plan.
            </P>
            <P>
                The page also keeps you honest. An entry written on another date says so, for example &ldquo;Added Dec
                25, 2026&rdquo;, and one you changed later is marked Edited.
            </P>

            <H2>See your month as you write</H2>
            <UL>
                <li>
                    <Strong>Every day in one list.</Strong> Each day shows its net P&amp;L, how many trades you closed and
                    how many entries you wrote, in green or red.
                </li>
                <li>
                    <Strong>The day&apos;s trades alongside.</Strong> See what you closed and what you opened, and read the
                    note on any trade without leaving the page.
                </li>
                <li>
                    <Strong>Any date.</Strong> Pick a year and month to fill in last week, or write tomorrow&apos;s plan
                    tonight. Days with no trades count too: &ldquo;stayed out&rdquo; is worth writing down.
                </li>
            </UL>

            <H2>How to use it</H2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 font-content text-[16px] leading-[1.7] text-text-muted">
                <li>
                    Open <Strong>Day journal</Strong> in the sidebar. It opens on today.
                </li>
                <li>Write your plan before the market opens and choose Add entry. You can add images, like a chart.</li>
                <li>Trade, then sync, import or log your trades. They show up beside what you wrote.</li>
                <li>Come back after the close and add your review.</li>
            </ol>

            <H2>On your Calendar too</H2>
            <P>
                Days you wrote about now carry a small notebook icon on the Calendar. Click a day and choose{" "}
                <Strong>See day journal</Strong> to read it.
            </P>

            <H2>Good to know</H2>
            <P>
                <Strong>It is private.</Strong> Your day journal never appears on your public profile or on a trade you
                share.
            </P>
            <P>
                <Strong>Drafts save as you type,</Strong> in the browser you are using, until you add the entry.
            </P>
            <P>
                Writing in the day journal is part of Arthveda Pro, and it is included in the free trial. It started as a
                request from a trader on Arthveda, so if something is missing from yours, tell us.
            </P>

            <div className="mt-12">
                <GetStarted label="Write today's entry" href={DAY_JOURNAL_URL} />
            </div>
        </>
    );
}
