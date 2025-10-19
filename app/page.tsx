"use client";

import { Editor } from "@/components/editor/editor";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Boardsmith Tables
          </h1>
          <p className="mt-2 text-gray-600">
            Professional table editor for board-ready presentations
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <Editor />
        </div>
      </div>
    </main>
  );
}
