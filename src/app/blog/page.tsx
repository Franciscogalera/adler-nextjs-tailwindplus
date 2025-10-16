"use client";

import { useTina } from "tinacms/dist/react";
import { client } from "../../../tina/__generated__/client";
import Link from "next/link";
import { use } from "react";

export default function BlogPage() {
  const data = use(
    client.queries.postConnection().then((response) => response)
  );

  const { data: tinaData } = useTina({
    query: data.query,
    variables: data.variables,
    data: data.data,
  });

  const posts = tinaData.postConnection.edges || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-cyan-900 mb-8">Blog Posts</h1>

        <div className="space-y-6">
          {posts.map((post) => (
            <article
              key={post.node.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-cyan-800 mb-2">
                {post.node.title}
              </h2>
              {post.node.date && (
                <p className="text-sm text-gray-500 mb-3">
                  {new Date(post.node.date).toLocaleDateString("de-DE")}
                </p>
              )}
              {post.node.excerpt && (
                <p className="text-gray-700 mb-4">{post.node.excerpt}</p>
              )}
              <div className="flex gap-4">
                <Link
                  href={`/blog/${post.node._sys.filename}`}
                  className="text-cyan-600 hover:text-cyan-700 font-medium"
                >
                  Weiterlesen →
                </Link>
                <Link
                  href={`/admin/index.html#/collections/post/${post.node._sys.filename}`}
                  className="text-cyan-500 hover:text-cyan-600 font-medium"
                  target="_blank"
                >
                  ✏️ Im Admin bearbeiten
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 p-4 bg-cyan-100 rounded-lg">
          <p className="text-sm text-cyan-900">
            💡 <strong>TinaCMS</strong> ist aktiv! Gehe zu{" "}
            <Link href="/admin" className="underline font-semibold">
              /admin
            </Link>{" "}
            um Inhalte zu bearbeiten.
          </p>
        </div>
      </div>
    </div>
  );
}
