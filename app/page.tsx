'use client';

import { useEffect, useState } from 'react';
import { Dashboard, defaultDashboard, getLevel, getProgress, formatNumber, formatCurrency, applyLocalAction } from '@/lib/dashboard';
import { apiBase, resolveDashboardEndpoint } from '@/lib/api';

export default function HomePage() {
    const [dashboard, setDashboard] = useState<Dashboard>(defaultDashboard);
    const [loading, setLoading] = useState(true);

    // Map to global CSS classes from globals.css
    const shellClass = "app-shell";
    const sectionCardClass = "panel";
    const panelCardClass = "panel";
    const itemCardClass = "selection-item";
    const chipClass = "panel-chip";
    const baseButtonClass = "primary-btn";
    const smallButtonClass = "secondary-btn";
    const strongHeadingClass = "";

    useEffect(() => {
        async function fetchDashboard() {
            try {
                const response = await fetch(`${apiBase}/api/v1/dashboard`);
                if (!response.ok) throw new Error('Failed to fetch');
                const data = await response.json();
                setDashboard(data);
            } catch (_error) {
                setDashboard(defaultDashboard);
            } finally {
                setLoading(false);
            }
        }

        fetchDashboard();
    }, []);

    // Periodic backend health check - updates dashboard.backendStatus
    useEffect(() => {
        let mounted = true;
        let timer: number | undefined;

        async function checkHealth() {
            try {
                const res = await fetch(`${apiBase}/health`);
                const ok = res.ok;
                if (!mounted) return;
                setDashboard((d) => ({ ...d, backendStatus: ok ? 'Online' : 'Offline' }));
            } catch (_err) {
                if (!mounted) return;
                setDashboard((d) => ({ ...d, backendStatus: 'Offline' }));
            }
            timer = window.setTimeout(checkHealth, 15000);
        }

        checkHealth();
        return () => {
            mounted = false;
            if (timer) clearTimeout(timer);
        };
    }, []);

    const level = getLevel(dashboard.lifetime);
    const progress = getProgress(dashboard.lifetime);
    const activeOutlet = dashboard.outlets.find((o) => o.id === dashboard.selectedOutletId) || dashboard.outlets[0];
    const activeProduct = dashboard.products.find((p) => p.id === dashboard.selectedProductId) || dashboard.products[0];

    const postAction = async (payload: { type: string; id?: string }) => {
        try {
            const endpoint = resolveDashboardEndpoint(payload.type, payload.id);
            const response = await fetch(`${apiBase}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (!response.ok) throw new Error('Request failed');
            const data = await response.json();
            setDashboard(data);
        } catch (_error) {
            const updated = applyLocalAction(dashboard, payload);
            setDashboard(updated);
        }
    };

    return (
        <main className={shellClass}>
            <div className="topbar">
                <div />
                <div>
                    <span className="status-pill">
                        <span className="dot" />
                        {dashboard.backendStatus ?? 'Checking backend...'}
                    </span>
                </div>
            </div>
            <section className="mb-8 space-y-6 w-full">
                {/* Header */}
                <div className="space-y-3">
                    <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[var(--accent)] font-semibold">Welcome back</p>
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <h1 className={`text-[clamp(2rem,4vw,3.5rem)] leading-none ${strongHeadingClass} mb-2 bg-gradient-to-r from-white via-white/95 to-white/85 bg-clip-text text-transparent`}>
                                {level.name} member
                            </h1>
                            <p className="text-[var(--muted)] max-w-lg">Unlock exclusive rewards and climb the membership ladder with every coffee purchase</p>
                        </div>
                        <div className={`${chipClass} hidden sm:flex`}>
                            ⚡ {dashboard.balance > 1000 ? 'High Earner' : 'Active'}
                        </div>
                    </div>
                </div>

                {/* Hero Card with Balance */}
                <article className={panelCardClass}>
                    <div className="hero-card">
                        {/* Balance Panel */}
                        <div className="balance-panel">
                            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--accent)] font-semibold">Points balance</p>
                            <div className="flex items-baseline gap-2.5 mb-1">
                                <strong className={`text-[clamp(3rem,6vw,5rem)] leading-none ${strongHeadingClass} bg-gradient-to-r from-[var(--accent)] via-[#f1bf72] to-[var(--accent)] bg-clip-text text-transparent`}>
                                    {formatNumber(dashboard.balance)}
                                </strong>
                                <span className="text-[var(--muted)] text-lg">pts</span>
                            </div>
                            <p className="text-[var(--muted)] text-sm">{level.name} member</p>
                            <div className="mt-5 space-y-2">
                                <div className="flex items-center justify-between gap-3 text-xs text-[var(--muted)]">
                                    <span className="font-semibold">Level progress</span>
                                    <span>
                                        <span className="text-[var(--accent)]">{Math.round(progress.progress)}%</span> to {progress.nextName}
                                    </span>
                                </div>
                                <div className="h-4 w-full overflow-hidden rounded-full bg-gradient-to-r from-white/10 to-white/5">
                                    <div
                                        className="h-full rounded-[inherit] bg-[linear-gradient(90deg,var(--accent),#f8d38e)] shadow-[0_0_12px_rgba(212,155,74,0.7)] transition-all duration-700 ease-out"
                                        style={{ width: `${progress.progress}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="hero-actions">
                            <button
                                className={`${baseButtonClass} border-0 bg-[linear-gradient(135deg,var(--accent),#f1bf72)] text-[#17120c] shadow-lg shadow-[rgba(212,155,74,0.4)] hover:shadow-[rgba(212,155,74,0.6)]`}
                                onClick={() => void postAction({ type: 'buy' })}
                            >
                                ☕ Beli Kopi Sekarang
                            </button>
                            <button
                                className={`${baseButtonClass} border border-[rgba(138,215,196,0.35)] bg-gradient-to-r from-[rgba(138,215,196,0.15)] to-[rgba(138,215,196,0.05)] text-[var(--text)] shadow-lg shadow-[rgba(138,215,196,0.2)]`}
                                onClick={() => {
                                    const activeChallenge = dashboard.challenges.find((c) => !dashboard.completedChallenges.includes(c.id)) || dashboard.challenges[0];
                                    void postAction({ type: 'complete-challenge', id: activeChallenge?.id });
                                }}
                            >
                                🎯 Claim Challenge
                            </button>
                            <button className={`${baseButtonClass} border border-white/10 bg-gradient-to-r from-white/[0.08] to-white/[0.02] text-[var(--text)]`} onClick={() => void postAction({ type: 'promo' })}>
                                ✨ Refresh Promo
                            </button>
                        </div>
                    </div>

                    {/* Mini Stats */}
                    <div className="mini-stats">
                        <article className={itemCardClass}>
                            <span className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">Lifetime points</span>
                            <strong className={`mt-2 block text-2xl ${strongHeadingClass} text-[var(--accent)]`}>{formatNumber(dashboard.lifetime)}</strong>
                        </article>
                        <article className={itemCardClass}>
                            <span className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">🔥 Streak</span>
                            <strong className={`mt-2 block text-2xl ${strongHeadingClass} text-[var(--accent-2)]`}>{dashboard.streak} days</strong>
                        </article>
                        <article className={itemCardClass}>
                            <span className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">✨ Redemptions</span>
                            <strong className={`mt-2 block text-2xl ${strongHeadingClass} text-[var(--accent-3)]`}>{dashboard.redemptions}</strong>
                        </article>
                        <article className={itemCardClass}>
                            <span className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">📍 Outlet</span>
                            <strong className={`mt-2 block text-lg ${strongHeadingClass} line-clamp-1`}>{activeOutlet.name}</strong>
                        </article>
                    </div>
                </article>
            </section>

            {/* Dashboard Grid */}
            <div className="dashboard-grid">
                {/* Purchase Studio */}
                <article className={`${panelCardClass} lg:col-span-2`}>
                    <div className="mb-5 flex items-center justify-between gap-3">
                        <div>
                            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--accent)] font-semibold">☕ Buy coffee</p>
                            <h2 className={`text-[1.5rem] ${strongHeadingClass} bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent`}>Purchase Studio</h2>
                        </div>
                        <span className={`${chipClass} bg-gradient-to-r from-[rgba(212,155,74,0.15)] to-[rgba(212,155,74,0.05)]`}>🏪 {activeProduct.name}</span>
                    </div>

                    {/* Outlets Section */}
                    <div className="space-y-4">
                        <p className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">Select outlet</p>
                        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
                            {dashboard.outlets.map((outlet) => (
                                <button
                                    key={outlet.id}
                                    className={`text-left ${itemCardClass} ${outlet.id === dashboard.selectedOutletId
                                        ? 'border-[rgba(212,155,74,0.6)] bg-gradient-to-br from-[rgba(212,155,74,0.15)] to-[rgba(212,155,74,0.05)] shadow-[0_0_16px_rgba(212,155,74,0.3)]'
                                        : 'bg-gradient-to-br from-white/[0.08] to-white/[0.02]'
                                        }`}
                                    onClick={() => void postAction({ type: 'select-outlet', id: outlet.id })}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <strong className="block text-base">{outlet.name}</strong>
                                            <p className="mt-1 text-xs text-[var(--muted)]">📍 {outlet.district}</p>
                                        </div>
                                        <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent)]/20 bg-[rgba(212,155,74,0.1)] px-2.5 py-1 text-xs font-bold text-[var(--accent)]">+{outlet.bonus}</span>
                                    </div>
                                    <p className="mt-2 text-xs leading-5 text-[var(--muted)] italic">&quot;{outlet.vibe}&quot;</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Products Section */}
                    <div className="mt-6 space-y-4 border-t border-white/5 pt-6">
                        <p className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">Choose product</p>
                        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
                            {dashboard.products.map((product) => (
                                <article
                                    key={product.id}
                                    className={`${itemCardClass} ${product.id === dashboard.selectedProductId
                                        ? 'border-[rgba(212,155,74,0.6)] bg-gradient-to-br from-[rgba(212,155,74,0.15)] to-[rgba(212,155,74,0.05)] shadow-[0_0_16px_rgba(212,155,74,0.3)]'
                                        : 'bg-gradient-to-br from-white/[0.08] to-white/[0.02]'
                                        }`}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <strong className="block text-base">{product.name}</strong>
                                            <p className="mt-1 text-xs font-semibold text-[var(--accent)]">Rp {formatCurrency(product.price)}</p>
                                        </div>
                                        <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-2)]/20 bg-[rgba(138,215,196,0.1)] px-2.5 py-1 text-xs font-bold text-[var(--accent-2)]">+{product.points}</span>
                                    </div>
                                    <p className="mt-2 text-xs leading-4 text-[var(--muted)]">{product.note}</p>
                                    <button className={`${smallButtonClass} mt-4 w-full`} onClick={() => void postAction({ type: 'buy-product', id: product.id })}>
                                        💳 Buy
                                    </button>
                                </article>
                            ))}
                        </div>
                    </div>
                </article>

                {/* Personal Promo */}
                <article className={panelCardClass}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--accent-2)] font-semibold">🎯 Personal promo</p>
                            <h2 className={`text-[1.35rem] ${strongHeadingClass} bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent`}>Recommended</h2>
                        </div>
                        <span className={`${chipClass} bg-gradient-to-r from-[rgba(138,215,196,0.15)] to-[rgba(138,215,196,0.05)]`}>✨ Smart</span>
                    </div>
                    <div className="mb-4 flex min-h-[180px] flex-col justify-between rounded-[16px] border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(138,215,196,0.12),transparent_35%),rgba(255,255,255,0.03)] p-[18px]">
                        <p className="mb-2 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--accent)]">{dashboard.promo.title}</p>
                        <h3 className={`text-[1.45rem] leading-[1.2] ${strongHeadingClass} bg-gradient-to-r from-[var(--accent-2)] to-[#8ad7c4] bg-clip-text text-transparent`}>{dashboard.promo.text}</h3>
                        <p className="mt-3 text-xs text-[var(--muted)]">The promo adapts to your membership level, streaks, and transaction behavior.</p>
                        <button
                            className={`${baseButtonClass} mt-4 border-0 bg-[linear-gradient(135deg,var(--accent-2),#d0fff3)] text-[#0d2b26] shadow-lg shadow-[rgba(138,215,196,0.4)]`}
                            onClick={() => void postAction({ type: 'promo' })}
                        >
                            Refresh
                        </button>
                    </div>
                </article>

                {/* Rewards Vault */}
                <article className={panelCardClass}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--accent-3)] font-semibold">🎁 Rewards vault</p>
                            <h2 className={`text-[1.35rem] ${strongHeadingClass} bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent`}>Redeem</h2>
                        </div>
                        <span className={chipClass}>{dashboard.rewards.length} rewards</span>
                    </div>
                    <div className="space-y-2">
                        {dashboard.rewards.slice(0, 3).map((reward) => (
                            <button
                                key={reward.id}
                                className={`${itemCardClass} w-full text-left`}
                                onClick={() => void postAction({ type: 'redeem', id: reward.id })}
                                disabled={dashboard.balance < reward.cost}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <strong className="block text-sm">{reward.name}</strong>
                                        <p className="mt-1 text-xs text-[var(--muted)]">{reward.description}</p>
                                    </div>
                                    <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-3)]/20 bg-[rgba(240,93,94,0.1)] px-2 py-1 text-xs font-bold text-[var(--accent-3)] whitespace-nowrap">
                                        -{reward.cost}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </article>

                {/* Challenges */}
                <article className={panelCardClass}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--accent-2)] font-semibold">⚡ Challenges</p>
                            <h2 className={`text-[1.35rem] ${strongHeadingClass} bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent`}>Earn more</h2>
                        </div>
                        <span className={chipClass}>Active</span>
                    </div>
                    <div className="space-y-2">
                        {dashboard.challenges.slice(0, 3).map((challenge) => (
                            <article key={challenge.id} className={itemCardClass}>
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <strong className="block text-sm">{challenge.name}</strong>
                                        <p className="mt-1 text-xs text-[var(--muted)]">{challenge.description}</p>
                                    </div>
                                    <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-2)]/20 bg-[rgba(138,215,196,0.1)] px-2 py-1 text-xs font-bold text-[var(--accent-2)]">+{challenge.reward}</span>
                                </div>
                                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
                                    <div className="h-full bg-[var(--accent-2)]" style={{ width: `${(challenge.progress / challenge.goal) * 100}%` }} />
                                </div>
                            </article>
                        ))}
                    </div>
                </article>

                {/* Membership Ladder */}
                <article className={`${panelCardClass} lg:col-span-2`}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--accent)] font-semibold">📊 Membership ladder</p>
                            <h2 className={`text-[1.35rem] ${strongHeadingClass} bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent`}>Your journey</h2>
                        </div>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {dashboard.membershipLevels.map((tier: any) => (
                            <div
                                key={tier.level}
                                className={`min-w-fit rounded-[16px] px-4 py-3 text-center transition-all duration-200 ${dashboard.lifetime >= tier.lifetime
                                    ? 'border border-[var(--accent)] bg-[rgba(212,155,74,0.15)] text-[var(--accent)] font-bold'
                                    : 'border border-white/10 bg-white/[0.05] text-[var(--muted)]'
                                    }`}
                            >
                                <strong className="block text-sm">{tier.name}</strong>
                                <p className="text-xs mt-1">{formatNumber(tier.lifetime)} pts</p>
                            </div>
                        ))}
                    </div>
                </article>

                {/* Activity Feed */}
                <article className={panelCardClass}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                            <p className="mb-2 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--accent-2)] font-semibold">📋 Activity</p>
                            <h2 className={`text-[1.35rem] ${strongHeadingClass} bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent`}>Recent</h2>
                        </div>
                        <span className={chipClass}>Live</span>
                    </div>
                    <div className="space-y-2 max-h-[360px] overflow-y-auto">
                        {dashboard.activity.slice(0, 6).map((item, idx) => (
                            <div key={`${item.type}-${idx}`} className={`${itemCardClass} flex items-start justify-between gap-3`}>
                                <div>
                                    <strong className="block text-sm">{item.type}</strong>
                                    <p className="text-xs text-[var(--muted)] mt-1">{item.detail}</p>
                                </div>
                                <time className="text-xs text-[var(--muted)] whitespace-nowrap">{item.time}</time>
                            </div>
                        ))}
                    </div>
                </article>
            </div>
        </main>
    );
}
