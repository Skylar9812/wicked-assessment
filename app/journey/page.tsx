// app/journey/page.tsx
import Link from "next/link";

export default function JourneyIntro() {
  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold">主故事（Intro，占位）</h1>
      <p className="mt-4 text-gray-600">
        这里放 wicked problem 的开场叙事（之后再写）。
      </p>

      <div className="mt-8">
        <Link
          className="inline-block px-4 py-2 rounded bg-black text-white"
          href="/journey/1"
        >
          开始闯关 →
        </Link>
      </div>
    </main>
  );
}
