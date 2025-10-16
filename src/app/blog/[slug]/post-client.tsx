"use client";

import { useTina, tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import Link from "next/link";
import type { PostQuery, PostQueryVariables } from "../../../../tina/__generated__/types";

interface PostClientProps {
  query: string;
  variables: PostQueryVariables;
  data: PostQuery;
}

export default function PostClient({ query, variables, data }: PostClientProps) {
  // Enable visual editing with useTina hook
  const { data: tinaData } = useTina({
    query,
    variables,
    data,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100">
      <article className="max-w-4xl mx-auto px-4 py-16">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center text-cyan-600 hover:text-cyan-700 mb-8"
        >
          ← Zurück zum Blog
        </Link>

        {/* Title - Editable */}
        <h1
          className="text-5xl font-bold text-cyan-900 mb-4"
          data-tina-field={tinaField(tinaData.post, "title")}
        >
          {tinaData.post.title}
        </h1>

        {/* Date */}
        {tinaData.post.date && (
          <p
            className="text-gray-600 mb-8"
            data-tina-field={tinaField(tinaData.post, "date")}
          >
            {new Date(tinaData.post.date).toLocaleDateString("de-DE", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        )}

        {/* Excerpt - Editable */}
        {tinaData.post.excerpt && (
          <div
            className="text-xl text-gray-700 mb-8 p-6 bg-cyan-50 rounded-lg border-l-4 border-cyan-500"
            data-tina-field={tinaField(tinaData.post, "excerpt")}
          >
            {tinaData.post.excerpt}
          </div>
        )}

        {/* Body - Editable Rich Text */}
        <div
          className="prose prose-lg prose-cyan max-w-none bg-white p-8 rounded-lg shadow-md"
          data-tina-field={tinaField(tinaData.post, "body")}
        >
          <TinaMarkdown content={tinaData.post.body} />
        </div>

        {/* Visual Editing Hint */}
        <div className="mt-12 p-6 bg-cyan-100 rounded-lg border-2 border-cyan-300">
          <h3 className="text-lg font-semibold text-cyan-900 mb-2">
            ✨ Visual Editing aktiviert!
          </h3>
          <p className="text-cyan-800 mb-3">
            Diese Seite unterstützt <strong>kontextuelles Editing</strong>. So
            funktioniert es:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-cyan-800">
            <li>
              Öffne das{" "}
              <Link href="/admin" className="underline font-semibold">
                Admin Panel
              </Link>
            </li>
            <li>Wähle "Posts" → "Hello World"</li>
            <li>Klicke auf das 👁️ Vorschau-Icon oben rechts</li>
            <li>
              Jetzt siehst du diese Seite <strong>neben</strong> dem Editor!
            </li>
            <li>Änderungen erscheinen sofort in der Vorschau 🎉</li>
          </ol>
        </div>
      </article>
    </div>
  );
}
