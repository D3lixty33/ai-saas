import React from 'react'
import { useState, useRef } from "react";
import { Sparkles, Copy, Check, AlertCircle, Loader2, Lightbulb } from "lucide-react";
import { renderMarkdown } from "../markdown.js";

const EXAMPLES = [
    "I'm a freelance designer serving SMB dental offices",
    "Solo dev with React + AI experience, $500/mo to spend",
    "Copywriter looking for a productized service I can automate",
];

function Home() {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const [usage, setUsage] = useState({ used: 0, limit: 10 });
    const outputRef = useRef(null);

    const limitReached = usage.used >= usage.limit;

    async function handleGenerate() {
        if (!input.trim() || loading || limitReached) return;

        setLoading(true);
        setError("");
        setOutput("");
        setCopied(false);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: input }),
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);

            setOutput(data.text || "");
            if (data.usage) setUsage(data.usage);

            setTimeout(() => {
                outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        } catch (e) {
            setError(e?.message || "Something went wrong. Try again.");
        } finally {
            setLoading(false);
        }
    }

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(output);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            setError("Couldn't copy to clipboard.");
        }
    }

    function handleKeyDown(e) {
        if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handleGenerate();
    }
    return (
        <div>
            <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-16">
                {/* Header */}
                <header className="mb-10 sm:mb-14">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-stone-300/70 bg-white/60 px-3 py-1 text-xs font-medium text-stone-600 backdrop-blur-sm">
                        <Sparkles className="h-3 w-3 text-amber-600" />
                        For freelancers &amp; solo founders
                    </div>
                    <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-stone-900 sm:text-5xl">
                        Find your next <em className="italic text-amber-700">SaaS idea</em>.
                    </h1>
                    <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-stone-600">
                        Describe your skills, niche, or constraints. Get specific,
                        research-backed MVP ideas you can actually ship.
                    </p>
                </header>

                {/* Input card */}
                <section className="rounded-2xl border border-stone-200 bg-white shadow-[0_1px_0_rgba(0,0,0,0.02),0_8px_24px_-12px_rgba(0,0,0,0.08)]">
                    <div className="p-5 sm:p-6">
                        <label htmlFor="idea-input" className="mb-2 block text-sm font-medium text-stone-700">
                            What are you working with?
                        </label>
                        <textarea
                            id="idea-input"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="e.g. I'm a freelance React dev. I have 10 hrs/week. I want a B2B SaaS under $100/mo pricing..."
                            rows={5}
                            disabled={loading}
                            className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-3 text-[15px] leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                        />

                        {!input && (
                            <div className="mt-3 flex flex-wrap gap-2">
                                {EXAMPLES.map((ex) => (
                                    <button
                                        key={ex}
                                        onClick={() => setInput(ex)}
                                        className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs text-stone-600 transition hover:border-amber-400 hover:bg-amber-50 hover:text-amber-800"
                                    >
                                        {ex}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="mt-5 flex items-center justify-between gap-4">
                            <div className="text-xs text-stone-500">
                                {limitReached ? (
                                    <span className="text-amber-700">
                                        Usage limit reached ({usage.used}/{usage.limit})
                                    </span>
                                ) : (
                                    <>
                                        {usage.used}/{usage.limit} generations used
                                    </>
                                )}
                            </div>
                            <button
                                onClick={handleGenerate}
                                disabled={!input.trim() || loading || limitReached}
                                className="group inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Lightbulb className="h-4 w-4 transition group-hover:text-amber-400" />
                                        Generate ideas
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </section>

                {/* Error */}
                {error && (
                    <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <div>
                            <div className="font-medium">Something went wrong</div>
                            <div className="mt-0.5 text-red-700/90">{error}</div>
                        </div>
                    </div>
                )}

                {/* Loading skeleton */}
                {loading && (
                    <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6">
                        <div className="space-y-3">
                            <div className="h-4 w-2/3 animate-pulse rounded bg-stone-100" />
                            <div className="h-3 w-full animate-pulse rounded bg-stone-100" />
                            <div className="h-3 w-5/6 animate-pulse rounded bg-stone-100" />
                            <div className="h-3 w-3/4 animate-pulse rounded bg-stone-100" />
                        </div>
                    </div>
                )}

                {/* Output */}
                {output && !loading && (
                    <section
                        ref={outputRef}
                        className="mt-6 rounded-2xl border border-stone-200 bg-white shadow-[0_1px_0_rgba(0,0,0,0.02),0_8px_24px_-12px_rgba(0,0,0,0.08)]"
                    >
                        <div className="flex items-center justify-between border-b border-stone-100 px-5 py-3 sm:px-6">
                            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-stone-500">
                                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                                Ideas for you
                            </div>
                            <button
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
                            >
                                {copied ? (
                                    <>
                                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-3.5 w-3.5" />
                                        Copy
                                    </>
                                )}
                            </button>
                        </div>
                        <div
                            className="p-5 sm:p-6"
                            dangerouslySetInnerHTML={{ __html: renderMarkdown(output) }}
                        />
                    </section>
                )}

                <footer className="mt-16 border-t border-stone-200 pt-6 text-center text-xs text-stone-500">
                    Built with Claude. Ideas are starting points — validate before building.
                </footer>
            </div>
        </div>
    )
}

export default Home