import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Archive,
  ArrowUpRight,
  BarChart3,
  Clock,
  Download,
  GitBranch,
  Lightbulb,
  MessageSquare,
  Play,
  Sparkles,
  Trash2,
} from 'lucide-react';
import clsx from 'clsx';
import { useSurveyStore } from '../../store/useSurveyStore';
import { useToastStore } from '../../store/useToastStore';
import type { PreviousCampaignRecord, SurveyResponseEntry } from '../../types/survey';
import { HoverSurface } from '../ui/HoverSurface';
import CountUp from '../reactbits/CountUp';
import SpotlightCard from '../reactbits/SpotlightCard';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function formatRelativeTime(timestamp: number, nowMs: number): string {
  const diffMs = Math.max(0, nowMs - timestamp);
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function computeStats(responses: SurveyResponseEntry[]) {
  const total = responses.length;
  if (total === 0) {
    return {
      total: 0,
      completionRate: 0,
      avgDuration: 0,
      logicRate: 0,
      completedCount: 0,
      dismissedCount: 0,
    };
  }
  const completedCount = responses.filter((r) => r.completed).length;
  const logicCount = responses.filter((r) => r.logicTriggered).length;
  const totalDuration = responses.reduce((sum, r) => sum + r.durationSeconds, 0);

  return {
    total,
    completionRate: Math.round((completedCount / total) * 100),
    avgDuration: Math.round(totalDuration / total),
    logicRate: Math.round((logicCount / total) * 100),
    completedCount,
    dismissedCount: total - completedCount,
  };
}

export function ReportsPage() {
  const campaignName = useSurveyStore((s) => s.campaignName);
  const questions = useSurveyStore((s) => s.questions);
  const introduction = useSurveyStore((s) => s.introduction);
  const thankYou = useSurveyStore((s) => s.thankYou);
  const styling = useSurveyStore((s) => s.styling);
  const liveResponses = useSurveyStore((s) => s.liveResponses);
  const previousCampaigns = useSurveyStore((s) => s.previousCampaigns);
  const lastSavedAt = useSurveyStore((s) => s.ui.lastSavedAt);
  const builderTheme = useSurveyStore((s) => s.ui.theme);

  const setCampaignName = useSurveyStore((s) => s.setCampaignName);
  const simulateSampleResponses = useSurveyStore((s) => s.simulateSampleResponses);
  const clearLiveResponses = useSurveyStore((s) => s.clearLiveResponses);
  const saveCurrentToArchive = useSurveyStore((s) => s.saveCurrentToArchive);
  const loadPreviousCampaign = useSurveyStore((s) => s.loadPreviousCampaign);
  const setActiveTab = useSurveyStore((s) => s.setActiveTab);
  const setActiveQuestionId = useSurveyStore((s) => s.setActiveQuestionId);
  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);
  const showToast = useToastStore((s) => s.showToast);

  const [selectedId, setSelectedId] = useState<string>('current-campaign');
  const [commentQuery, setCommentQuery] = useState('');
  const [mountNow] = useState(() => Date.now());
  const referenceNow = lastSavedAt ?? mountNow;

  const allCampaigns: PreviousCampaignRecord[] = useMemo(() => {
    const currentRecord: PreviousCampaignRecord = {
      id: 'current-campaign',
      name: campaignName.trim() || 'Current Draft',
      status: 'live',
      updatedAt: referenceNow,
      completionDelta: 'Live session',
      config: { introduction, questions, thankYou, styling },
      responses: liveResponses,
    };
    return [currentRecord, ...previousCampaigns];
  }, [
    campaignName,
    introduction,
    questions,
    thankYou,
    styling,
    liveResponses,
    previousCampaigns,
    referenceNow,
  ]);

  const activeCampaign = useMemo(
    () => allCampaigns.find((c) => c.id === selectedId) ?? allCampaigns[0],
    [allCampaigns, selectedId],
  );

  const stats = useMemo(() => computeStats(activeCampaign?.responses ?? []), [activeCampaign]);

  const questionAnalytics = useMemo(() => {
    if (!activeCampaign) return [];
    return activeCampaign.config.questions.map((q, qIdx) => {
      const optionCounts = new Map<string, number>();
      q.options.forEach((o) => optionCounts.set(o.id, 0));

      let totalSelections = 0;
      let commentCount = 0;
      for (const resp of activeCampaign.responses) {
        const ans = resp.answers.find((a) => a.questionId === q.id);
        if (!ans) continue;
        if (ans.comment) commentCount += 1;
        for (const optId of ans.optionIds) {
          optionCounts.set(optId, (optionCounts.get(optId) ?? 0) + 1);
          totalSelections += 1;
        }
      }

      const rows = q.options.map((o) => {
        const count = optionCounts.get(o.id) ?? 0;
        const pct = totalSelections > 0 ? Math.round((count / totalSelections) * 100) : 0;
        return { id: o.id, label: o.label, count, pct };
      });
      const maxCount = Math.max(0, ...rows.map((r) => r.count));

      return {
        question: q,
        index: qIdx,
        totalSelections,
        commentCount,
        rows,
        maxCount,
      };
    });
  }, [activeCampaign]);

  const commentEntries = useMemo(() => {
    if (!activeCampaign) return [];
    const list: Array<{
      id: string;
      questionIndex: number;
      questionTitle: string;
      optionLabels: string[];
      comment: string;
      submittedAt: number;
      deviceSize: string;
      completed: boolean;
    }> = [];

    for (const resp of activeCampaign.responses) {
      for (const ans of resp.answers) {
        if (!ans.comment) continue;
        const qIdx = activeCampaign.config.questions.findIndex((q) => q.id === ans.questionId);
        const q = activeCampaign.config.questions[qIdx];
        if (!q) continue;
        const optionLabels = ans.optionIds
          .map((oid) => q.options.find((o) => o.id === oid)?.label ?? 'Option')
          .filter(Boolean);

        list.push({
          id: `${resp.id}-${ans.questionId}`,
          questionIndex: qIdx,
          questionTitle: q.title,
          optionLabels,
          comment: ans.comment,
          submittedAt: resp.submittedAt,
          deviceSize: resp.deviceSize.toUpperCase(),
          completed: resp.completed,
        });
      }
    }

    const q = commentQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (item) =>
        item.comment.toLowerCase().includes(q) ||
        item.questionTitle.toLowerCase().includes(q) ||
        item.optionLabels.some((l) => l.toLowerCase().includes(q)),
    );
  }, [activeCampaign, commentQuery]);

  const deviceBreakdown = useMemo(() => {
    if (!activeCampaign) return [];
    const counts = { sm: 0, md: 0, lg: 0 };
    for (const r of activeCampaign.responses) {
      counts[r.deviceSize] = (counts[r.deviceSize] ?? 0) + 1;
    }
    const total = Math.max(1, activeCampaign.responses.length);
    return [
      {
        key: 'sm',
        label: 'Compact (S)',
        count: counts.sm,
        pct: Math.round((counts.sm / total) * 100),
      },
      {
        key: 'md',
        label: 'Standard (M)',
        count: counts.md,
        pct: Math.round((counts.md / total) * 100),
      },
      {
        key: 'lg',
        label: 'Large (L)',
        count: counts.lg,
        pct: Math.round((counts.lg / total) * 100),
      },
    ];
  }, [activeCampaign]);

  const improvementInsight = useMemo(() => {
    if (!activeCampaign || activeCampaign.responses.length === 0) return null;
    const mostCommented = [...questionAnalytics].sort((a, b) => b.commentCount - a.commentCount)[0];
    if (stats.dismissedCount > 0 && stats.completionRate < 85) {
      return {
        title: `${stats.dismissedCount} respondent(s) dismissed before completion`,
        detail:
          'Consider shortening subtitle copy or moving optional comments to the final question to lift completion.',
        questionId: activeCampaign.config.questions[0]?.id,
      };
    }
    if (mostCommented && mostCommented.commentCount > 0) {
      const topOpt = [...mostCommented.rows].sort((a, b) => b.count - a.count)[0];
      return {
        title: `Highest feedback density on Question ${mostCommented.index + 1}`,
        detail: topOpt
          ? `"${topOpt.label}" leads at ${topOpt.pct}% with ${mostCommented.commentCount} open comment(s) to review.`
          : `${mostCommented.commentCount} respondent comment(s) logged on this step.`,
        questionId: mostCommented.question.id,
      };
    }
    return {
      title: `Completion steady at ${stats.completionRate}%`,
      detail: `Average completion time is ${stats.avgDuration}s across ${stats.total} recorded responses.`,
      questionId: activeCampaign.config.questions[0]?.id,
    };
  }, [activeCampaign, questionAnalytics, stats]);

  const handleExportCsv = () => {
    if (!activeCampaign) return;
    const headers = [
      'response_id',
      'submitted_at',
      'completed',
      'duration_seconds',
      'logic_triggered',
      'device',
      'answers_summary',
      'comments',
    ];
    const rows = activeCampaign.responses.map((r) => {
      const ansText = r.answers
        .map((a) => {
          const q = activeCampaign.config.questions.find((qq) => qq.id === a.questionId);
          const labels = a.optionIds
            .map((oid) => q?.options.find((o) => o.id === oid)?.label ?? oid)
            .join('|');
          return `${q?.title ?? a.questionId}: ${labels}`;
        })
        .join(' ; ');
      const commentsText = r.answers
        .map((a) => a.comment)
        .filter(Boolean)
        .join(' ; ');
      return [
        r.id,
        new Date(r.submittedAt).toISOString(),
        String(r.completed),
        String(r.durationSeconds),
        String(r.logicTriggered),
        r.deviceSize,
        `"${ansText.replace(/"/g, '""')}"`,
        `"${commentsText.replace(/"/g, '""')}"`,
      ].join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeCampaign.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-report.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported CSV report', 'success');
  };

  const handleLoadIntoBuilder = (campaign: PreviousCampaignRecord) => {
    if (campaign.id === 'current-campaign') {
      setActiveTab('content');
      return;
    }
    const ok = loadPreviousCampaign(campaign.id);
    if (ok) {
      showToast(`Loaded "${campaign.name}" into builder`, 'success');
    }
  };

  const handleRefineQuestion = (questionId?: string) => {
    if (!activeCampaign) return;
    if (activeCampaign.id !== 'current-campaign') {
      loadPreviousCampaign(activeCampaign.id);
    }
    if (questionId) {
      setActiveQuestionId(questionId);
      setPreviewPage({ kind: 'question', questionId });
    }
    setActiveTab('content');
  };

  return (
    <div className="space-y-6">
      {/* Top Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-black/[0.1] bg-[#faf8f3] p-4 dark:border-white/[0.08] dark:bg-[#19191b]">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/[0.1] bg-[#f1eee6] text-[#2563eb] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#60a5fa]">
            <BarChart3 className="h-4 w-4" strokeWidth={1.5} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="campaign-name-input" className="sr-only">
                Active campaign name
              </label>
              <input
                id="campaign-name-input"
                type="text"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                className="min-w-[180px] rounded-md border border-transparent bg-transparent px-1.5 py-0.5 text-base font-medium text-[#1e293b] outline-none transition-colors hover:border-black/[0.12] focus:border-[#2563eb] dark:text-[#ededed] dark:hover:border-white/[0.12] dark:focus:border-[#3b82f6]"
              />
              <span className="text-xs text-[#64748b] dark:text-[#85858b]">
                {allCampaigns.length} campaigns stored locally
              </span>
            </div>
            <p className="px-1.5 text-xs text-[#64748b] dark:text-[#85858b]">
              Inspect live preview submissions and revisit archived surveys for iteration
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              simulateSampleResponses(5);
              setSelectedId('current-campaign');
              showToast('Added 5 sample responses to live campaign', 'success');
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.1] bg-[#f1eee6] px-3 text-xs font-medium text-[#1e293b] transition-colors duration-150 hover:bg-[#e8e4da] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:hover:bg-white/[0.1] active:scale-[0.98]"
          >
            <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Simulate 5</span>
          </button>

          <button
            type="button"
            onClick={() => {
              saveCurrentToArchive();
              showToast(`Saved "${campaignName}" snapshot to archive`, 'success');
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.1] bg-[#f1eee6] px-3 text-xs font-medium text-[#1e293b] transition-colors duration-150 hover:bg-[#e8e4da] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:hover:bg-white/[0.1] active:scale-[0.98]"
          >
            <Archive className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Archive snapshot</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#1e293b] px-3 text-xs font-medium text-[#faf8f3] transition-opacity duration-150 hover:opacity-90 dark:bg-[#ededed] dark:text-[#141415] active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Main Split: Previous Surveys Directory + Selected Report */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Previous & Current Surveys */}
        <aside className="space-y-3 lg:col-span-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-medium text-[#737373] dark:text-[#85858b]">
              Surveys archive <span className="font-mono-spec">({allCampaigns.length})</span>
            </h2>
            {selectedId === 'current-campaign' && liveResponses.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearLiveResponses();
                  showToast('Cleared live campaign responses', 'info');
                }}
                className="inline-flex items-center gap-1 text-xs text-[#737373] transition-colors hover:text-[#dc2626] dark:text-[#85858b] dark:hover:text-[#e5484d]"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Clear live</span>
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {allCampaigns.map((camp) => {
              const isSelected = activeCampaign?.id === camp.id;
              const campStats = computeStats(camp.responses);
              return (
                <HoverSurface
                  key={camp.id}
                  lift
                  className={clsx(
                    'rounded-xl border bg-[#faf8f3] p-3.5 transition-colors duration-150 dark:bg-[#19191b]',
                    isSelected
                      ? 'border-[#2563eb]/60 ring-1 ring-[#2563eb]/20 dark:border-[#3b82f6]/60'
                      : 'border-black/[0.1] hover:border-black/[0.2] dark:border-white/[0.08] dark:hover:border-white/[0.16]',
                  )}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(camp.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(camp.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={clsx(
                              'h-1.5 w-1.5 shrink-0 rounded-full',
                              camp.status === 'live'
                                ? 'bg-[#16a34a] dark:bg-[#4cc38a]'
                                : 'bg-[#737373] dark:bg-[#85858b]',
                            )}
                          />
                          <h3 className="truncate text-sm font-medium text-[#1e293b] dark:text-[#ededed]">
                            {camp.name}
                          </h3>
                        </div>
                        <p className="font-mono-spec mt-1 text-[11px] text-[#64748b] dark:text-[#85858b]">
                          {camp.status === 'live'
                            ? 'Active draft'
                            : formatRelativeTime(camp.updatedAt, referenceNow)}{' '}
                          &middot; {camp.config.questions.length} pages
                        </p>
                      </div>
                      <span className="font-mono-spec shrink-0 rounded-md border border-black/[0.1] bg-[#f1eee6] px-2 py-0.5 text-[11px] text-[#475569] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6]">
                        {campStats.total} resp
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-black/[0.06] pt-2.5 dark:border-white/[0.06]">
                      <span className="font-mono-spec text-xs text-[#525252] dark:text-[#a1a1a6]">
                        {campStats.completionRate}% completed
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLoadIntoBuilder(camp);
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#2563eb] transition-colors duration-150 hover:bg-[#2563eb]/10 dark:text-[#60a5fa] dark:hover:bg-[#3b82f6]/15"
                      >
                        <span>
                          {camp.id === 'current-campaign' ? 'Edit draft' : 'Open in builder'}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </HoverSurface>
              );
            })}
          </div>
        </aside>

        {/* Right: Report Analytics Canvas */}
        {activeCampaign && (
          <div className="space-y-5 lg:col-span-8">
            {/* KPI Row */}
            <SpotlightCard
              theme={builderTheme}
              intensity={0.05}
              borderGlow={0.25}
              spotlightSize={320}
              className="!rounded-xl !p-4"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-medium text-[#1e293b] dark:text-[#ededed]">
                    {activeCampaign.name}
                  </h2>
                  <p className="text-xs text-[#64748b] dark:text-[#85858b]">
                    {activeCampaign.completionDelta}
                  </p>
                </div>
                {activeCampaign.id !== 'current-campaign' && (
                  <button
                    type="button"
                    onClick={() => handleLoadIntoBuilder(activeCampaign)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.1] bg-[#f1eee6] px-3 text-xs font-medium text-[#1e293b] transition-colors hover:bg-[#e8e4da] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed]"
                  >
                    <span>Duplicate & improve</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <HoverSurface
                  lift
                  className="rounded-lg border border-black/[0.1] bg-[#f3f0e8] p-3 dark:border-white/[0.08] dark:bg-[#141415]"
                >
                  <span className="text-xs text-[#64748b] dark:text-[#85858b]">
                    Total responses
                  </span>
                  <div className="font-mono-spec mt-1 text-2xl font-medium text-[#1e293b] dark:text-[#ededed]">
                    <CountUp to={stats.total} mode="roll" duration={0.45} trigger="load" />
                  </div>
                </HoverSurface>

                <HoverSurface
                  lift
                  className="rounded-lg border border-black/[0.1] bg-[#f3f0e8] p-3 dark:border-white/[0.08] dark:bg-[#141415]"
                >
                  <span className="text-xs text-[#64748b] dark:text-[#85858b]">
                    Completion rate
                  </span>
                  <div className="font-mono-spec mt-1 text-2xl font-medium text-[#1e293b] dark:text-[#ededed]">
                    <CountUp
                      to={stats.completionRate}
                      suffix="%"
                      mode="roll"
                      duration={0.45}
                      trigger="load"
                    />
                  </div>
                </HoverSurface>

                <HoverSurface
                  lift
                  className="rounded-lg border border-black/[0.1] bg-[#f3f0e8] p-3 dark:border-white/[0.08] dark:bg-[#141415]"
                >
                  <span className="text-xs text-[#64748b] dark:text-[#85858b]">Avg duration</span>
                  <div className="font-mono-spec mt-1 flex items-center gap-1.5 text-2xl font-medium text-[#1e293b] dark:text-[#ededed]">
                    <Clock
                      className="h-4 w-4 text-[#64748b] dark:text-[#85858b]"
                      strokeWidth={1.5}
                    />
                    <CountUp
                      to={stats.avgDuration}
                      suffix="s"
                      mode="roll"
                      duration={0.45}
                      trigger="load"
                    />
                  </div>
                </HoverSurface>

                <HoverSurface
                  lift
                  className="rounded-lg border border-black/[0.1] bg-[#f3f0e8] p-3 dark:border-white/[0.08] dark:bg-[#141415]"
                >
                  <span className="text-xs text-[#64748b] dark:text-[#85858b]">
                    Logic branches hit
                  </span>
                  <div className="font-mono-spec mt-1 flex items-center gap-1.5 text-2xl font-medium text-[#2563eb] dark:text-[#60a5fa]">
                    <GitBranch className="h-4 w-4" strokeWidth={1.5} />
                    <CountUp
                      to={stats.logicRate}
                      suffix="%"
                      mode="roll"
                      duration={0.45}
                      trigger="load"
                    />
                  </div>
                </HoverSurface>
              </div>
            </SpotlightCard>

            {/* Actionable Improvement Callout */}
            {improvementInsight && (
              <HoverSurface className="rounded-xl border border-black/[0.1] bg-[#f6f3eb] p-4 dark:border-white/[0.08] dark:bg-[#19191b]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Lightbulb
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb] dark:text-[#60a5fa]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-sm font-medium text-[#1e293b] dark:text-[#ededed]">
                        {improvementInsight.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#475569] dark:text-[#85858b]">
                        {improvementInsight.detail}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRefineQuestion(improvementInsight.questionId)}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-black/[0.1] bg-[#faf8f3] px-3 text-xs font-medium text-[#1e293b] transition-colors hover:bg-[#e8e4da] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] active:scale-[0.98]"
                  >
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Refine in editor</span>
                  </button>
                </div>
              </HoverSurface>
            )}

            {/* Question-by-Question Breakdown */}
            <div className="space-y-3">
              <h3 className="px-1 text-xs font-medium text-[#737373] dark:text-[#85858b]">
                Question breakdown
              </h3>

              {questionAnalytics.map((item) => (
                <HoverSurface
                  key={item.question.id}
                  className="rounded-xl border border-black/[0.1] bg-[#faf8f3] p-4 dark:border-white/[0.08] dark:bg-[#19191b]"
                >
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-spec text-xs text-[#64748b] dark:text-[#85858b]">
                          Q{item.index + 1}
                        </span>
                        <h4 className="text-sm font-medium text-[#1e293b] dark:text-[#ededed]">
                          {item.question.title.trim() || 'Untitled question'}
                        </h4>
                      </div>
                      <p className="font-mono-spec mt-0.5 text-xs text-[#64748b] dark:text-[#85858b]">
                        {item.totalSelections} selections &middot; {item.commentCount} comments
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRefineQuestion(item.question.id)}
                      className="text-xs font-medium text-[#2563eb] hover:underline dark:text-[#60a5fa]"
                    >
                      Edit question
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {item.rows.map((row) => {
                      const isLeader = item.maxCount > 0 && row.count === item.maxCount;
                      return (
                        <div key={row.id} className="space-y-1">
                          <div className="flex items-center justify-between gap-3 text-xs">
                            <span className="truncate font-medium text-[#1e293b] dark:text-[#ededed]">
                              {row.label}
                            </span>
                            <span className="font-mono-spec shrink-0 text-[#475569] dark:text-[#a1a1a6]">
                              {row.count} ({row.pct}%)
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#e8e4da] dark:bg-[#232325]">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${row.pct}%` }}
                              transition={{ duration: 0.4, ease: EASE_OUT }}
                              className={clsx(
                                'h-full rounded-full',
                                isLeader
                                  ? 'bg-[#2563eb] dark:bg-[#3b82f6]'
                                  : 'bg-[#a1a1aa] dark:bg-[#52525b]',
                              )}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </HoverSurface>
              ))}
            </div>

            {/* Bottom Row: Device Breakdown + Comments Feed */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              <HoverSurface className="rounded-xl border border-black/[0.1] bg-[#faf8f3] p-4 dark:border-white/[0.08] dark:bg-[#19191b] md:col-span-5">
                <h3 className="mb-3 text-xs font-medium text-[#64748b] dark:text-[#85858b]">
                  Device viewport & outcome
                </h3>

                <div className="space-y-2.5">
                  {deviceBreakdown.map((dev) => (
                    <div key={dev.key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#1e293b] dark:text-[#ededed]">{dev.label}</span>
                        <span className="font-mono-spec text-[#64748b] dark:text-[#85858b]">
                          {dev.count} ({dev.pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8e4da] dark:bg-[#232325]">
                        <div
                          style={{ width: `${dev.pct}%` }}
                          className="h-full rounded-full bg-[#475569] dark:bg-[#a1a1a6]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/[0.08] pt-3 dark:border-white/[0.06]">
                  <div>
                    <span className="block text-[11px] text-[#64748b] dark:text-[#85858b]">
                      Completed
                    </span>
                    <span className="font-mono-spec text-sm font-medium text-[#16a34a] dark:text-[#4cc38a]">
                      {stats.completedCount}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#64748b] dark:text-[#85858b]">
                      Dismissed
                    </span>
                    <span className="font-mono-spec text-sm font-medium text-[#dc2626] dark:text-[#e5484d]">
                      {stats.dismissedCount}
                    </span>
                  </div>
                </div>
              </HoverSurface>

              <HoverSurface className="rounded-xl border border-black/[0.1] bg-[#faf8f3] p-4 dark:border-white/[0.08] dark:bg-[#19191b] md:col-span-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <MessageSquare
                      className="h-4 w-4 text-[#64748b] dark:text-[#85858b]"
                      strokeWidth={1.5}
                    />
                    <h3 className="text-xs font-medium text-[#64748b] dark:text-[#85858b]">
                      Respondent comments ({commentEntries.length})
                    </h3>
                  </div>

                  <input
                    type="text"
                    value={commentQuery}
                    onChange={(e) => setCommentQuery(e.target.value)}
                    placeholder="Filter comments"
                    aria-label="Filter respondent comments"
                    className="h-7 w-full rounded-md border border-black/[0.1] bg-[#f3f0e8] px-2.5 text-xs text-[#1e293b] outline-none focus:border-[#2563eb] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:focus:border-[#3b82f6] sm:w-40"
                  />
                </div>

                {commentEntries.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#64748b] dark:text-[#85858b]">
                    No comments recorded for this filter
                  </p>
                ) : (
                  <div className="max-h-60 space-y-2.5 overflow-y-auto pr-1">
                    {commentEntries.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-lg border border-black/[0.08] bg-[#f3f0e8] p-3 dark:border-white/[0.06] dark:bg-[#141415]"
                      >
                        <p className="text-xs leading-relaxed text-[#1e293b] dark:text-[#ededed]">
                          &ldquo;{item.comment}&rdquo;
                        </p>
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#737373] dark:text-[#85858b]">
                          <span>
                            Q{item.questionIndex + 1} &middot; {item.optionLabels.join(', ')}
                          </span>
                          <span className="font-mono-spec">
                            {item.deviceSize} &middot;{' '}
                            {formatRelativeTime(item.submittedAt, referenceNow)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </HoverSurface>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
