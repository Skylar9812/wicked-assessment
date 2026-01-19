"use client";

import { useState } from "react";
import Link from "next/link";

type Choice = {
  id: string;
  label: string;
  feedbackTitle: string;
  feedbackBody: string;
};

export default function LevelPage(props: {
  level: number;
  title: string;
  scenario: string;
  choices: Choice[];
  nextHref: string;

  takeaway: string;
  researchSnapshots: string[]; // ideally 2 items, but can be more
  tryTomorrow: string;
}) {
  const {
    level,
    title,
    scenario,
    choices,
    nextHref,
    takeaway,
    researchSnapshots,
    tryTomorrow,
  } = props;

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedChoice = choices.find((c) => c.id === selectedId);

  return (
    <main className="p-8 max-w-3xl mx-auto">
      {/* Top breadcrumb */}
      <div className="text-sm text-gray-500">Journey / Level {level}</div>

      {/* Title */}
      <h1 className="text-3xl font-bold mt-2">{title}</h1>

      {/* Scenario */}
      <section className="mt-6 p-4 border rounded-lg">
        <h2 className="font-semibold">Scenario</h2>
        <p className="mt-2 text-gray-700 whitespace-pre-line">{scenario}</p>
      </section>

      {/* Choices */}
      <section className="mt-6">
        <h2 className="font-semibold">Your choice</h2>

        <div className="mt-3 space-y-2">
          {choices.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              className={`w-full text-left px-4 py-3 rounded-lg border transition
                ${selectedId === c.id ? "border-black" : "border-gray-300"}
              `}
              aria-pressed={selectedId === c.id}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* Feedback */}
      <section className="mt-6 p-4 border rounded-lg min-h-[110px]">
        <h2 className="font-semibold">Feedback</h2>

        {!selectedChoice ? (
          <p className="mt-2 text-gray-500">
            Choose an option to see what happens.
          </p>
        ) : (
          <div className="mt-2">
            <div className="font-semibold">{selectedChoice.feedbackTitle}</div>
            <p className="mt-1 text-gray-700 whitespace-pre-line">
              {selectedChoice.feedbackBody}
            </p>
          </div>
        )}
      </section>

      {/* Wrap-up (only after a choice is selected) */}
      {selectedChoice && (
        <section className="mt-6 p-4 border rounded-lg">
          <h2 className="font-semibold">Level wrap-up</h2>

          <div className="mt-3">
            <div className="font-semibold">Takeaway</div>
            <p className="mt-1 text-gray-700 whitespace-pre-line">{takeaway}</p>
          </div>

          <div className="mt-4">
            <div className="font-semibold">Research snapshot</div>
            <ul className="mt-1 list-disc pl-5 text-gray-700">
              {researchSnapshots.map((item, idx) => (
                <li key={idx} className="whitespace-pre-line">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
            <div className="font-semibold">Try this tomorrow</div>
            <p className="mt-1 text-gray-700 whitespace-pre-line">
              {tryTomorrow}
            </p>
          </div>
        </section>
      )}

      {/* Bottom nav */}
      <div className="mt-8 flex items-center justify-between">
        <Link className="text-gray-600 underline" href="/journey">
          ← Back to intro
        </Link>

        <Link
          className={`px-4 py-2 rounded text-white ${
            selectedChoice ? "bg-black" : "bg-gray-300 pointer-events-none"
          }`}
          href={nextHref}
          aria-disabled={!selectedChoice}
        >
          Next →
        </Link>
      </div>
    </main>
  );
}
