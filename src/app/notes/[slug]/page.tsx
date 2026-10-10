import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft,
  Clock,
  Calendar,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { notesData } from '@/data/notesData';
import SpotlightCard from '@/components/SpotlightCard';
import ShareNoteButton from './ShareNoteButton';

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return notesData.map((note) => ({
    slug: note.slug,
  }));
}

async function NoteDetailContent({ paramsPromise }: { paramsPromise: Promise<{ slug: string }> }) {
  const { slug } = await paramsPromise;
  const noteIndex = notesData.findIndex((n) => n.slug === slug);

  if (noteIndex === -1) {
    notFound();
  }

  const note = notesData[noteIndex];
  const prevNote = noteIndex > 0 ? notesData[noteIndex - 1] : null;
  const nextNote = noteIndex < notesData.length - 1 ? notesData[noteIndex + 1] : null;

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 relative z-10">
      {/* 1. Top Navigation & Actions */}
      <div className="flex items-center justify-between gap-4 text-xs">
        <Link
          href="/notes"
          className="text-[var(--accent-violet)] hover:text-[var(--accent-rose)] font-bold inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Engineering Logbook
        </Link>

        <ShareNoteButton />
      </div>

      {/* 2. Article Header */}
      <SpotlightCard className="p-6 sm:p-10 rounded-3xl space-y-6 shadow-xl border border-[var(--border-main)]">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <span className="px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] font-bold rounded-lg uppercase">
            {note.category}
          </span>

          <div className="flex items-center gap-3 text-[var(--text-muted)]">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
              {note.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
              {note.readTime}
            </span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight leading-tight">
          {note.title}
        </h1>

        <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed border-l-2 border-[var(--accent-violet)] pl-4 italic">
          {note.summary}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--border-main)] font-mono text-xs">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-[10px] rounded-md font-semibold"
            >
              #{tag}
            </span>
          ))}
        </div>
      </SpotlightCard>

      {/* 3. Main Article Content */}
      <SpotlightCard className="p-6 sm:p-10 rounded-3xl space-y-6 text-[var(--text-heading)] leading-relaxed text-sm shadow-md border border-[var(--border-main)]">
        <div className="max-w-none text-[var(--text-body)] text-sm sm:text-base leading-relaxed [&_h3]:mt-8 [&_h3]:border-b [&_h3]:border-[var(--border-main)] [&_h3]:pb-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[var(--text-heading)] [&_p]:my-4 [&_strong]:font-bold [&_strong]:text-[var(--text-heading)] [&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_blockquote]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-[var(--accent-violet)] [&_blockquote]:pl-4 [&_blockquote]:italic [&_pre]:my-5 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-[var(--border-main)] [&_pre]:bg-slate-950 [&_pre]:p-4 [&_pre]:text-xs [&_pre]:text-slate-100 [&_code]:font-mono [&_code]:text-[0.9em] [&_code:not(pre_code)]:rounded [&_code:not(pre_code)]:bg-[var(--badge-bg)] [&_code:not(pre_code)]:px-1 [&_table]:w-full [&_th]:border [&_th]:border-[var(--border-main)] [&_th]:bg-[var(--bg-card)] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_td]:border [&_td]:border-[var(--border-main)] [&_td]:px-3 [&_td]:py-2">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              table: ({ children }) => (
                <div className="my-5 overflow-x-auto">
                  <table className="min-w-[520px]">{children}</table>
                </div>
              ),
            }}
          >
            {note.content}
          </ReactMarkdown>
        </div>

        {/* Engineering Takeaways Box */}
        <div className="p-5 bg-[var(--bg-card)] border border-[var(--accent-violet)]/30 rounded-2xl space-y-2 mt-8">
          <h3 className="text-xs font-bold text-[var(--accent-violet)] uppercase tracking-wider font-mono flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[var(--accent-rose)]" />
            ENGINEERING NOTE SUMMARY
          </h3>
          <p className="text-xs text-[var(--text-body)] leading-relaxed">
            These notes are educational project write-ups, not a substitute for component datasheets, independent testing, or certified safety guidance. Verify wiring, ratings, and operating limits for your exact hardware before building.
          </p>
        </div>
      </SpotlightCard>

      {/* 4. Author Card */}
      <div className="p-6 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-rose-500 flex items-center justify-center text-white font-mono font-extrabold text-lg shadow-sm shrink-0">
          JC
        </div>
        <div className="space-y-0.5">
          <p className="font-bold text-[var(--text-heading)] text-sm">JC Camacho</p>
          <p className="text-xs text-[var(--accent-rose)] font-medium">Computer Engineering Graduate · Hardware &amp; Software Developer</p>
          <p className="text-xs text-[var(--text-muted)]">Project work across embedded systems, robotics, computer vision, and web development.</p>
        </div>
      </div>

      {/* 5. Next / Prev Navigation */}
      <div className="pt-6 border-t border-[var(--border-main)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold">
        {prevNote ? (
          <Link
            href={`/notes/${prevNote.slug}`}
            className="px-4 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--accent-violet)] rounded-xl flex items-center gap-2 transition-colors font-bold shadow-xs hover:border-[var(--accent-violet)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Prev: {prevNote.title.slice(0, 30)}...</span>
          </Link>
        ) : <div />}

        <Link
          href="/notes"
          className="px-4 py-2.5 bg-[var(--bg-card)] text-[var(--text-body)] hover:text-[var(--text-heading)] border border-[var(--border-main)] rounded-xl font-bold shadow-xs"
        >
          All Notes
        </Link>

        {nextNote ? (
          <Link
            href={`/notes/${nextNote.slug}`}
            className="px-4 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--accent-violet)] rounded-xl flex items-center gap-2 transition-colors font-bold shadow-xs hover:border-[var(--accent-violet)]"
          >
            <span>Next: {nextNote.title.slice(0, 30)}...</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        ) : <div />}
      </div>
    </article>
  );
}

export default function NoteDetailPage({ params }: NotePageProps) {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto py-12 px-4 text-[var(--accent-violet)] text-sm font-mono">Loading note...</div>}>
      <NoteDetailContent paramsPromise={params} />
    </Suspense>
  );
}
