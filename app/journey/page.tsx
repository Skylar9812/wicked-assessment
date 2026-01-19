import Link from "next/link";

export default function JourneyIntroPage() {
  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold">
        Teaching with AI: What Changes When Everyone Has a Co-Writer?
      </h1>

      <p className="mt-4 text-gray-700">
        Generative AI is now part of everyday academic work—often in ways we
        can&apos;t see.
        <br />
        <br />
        Many university teachers are asking the same questions: How do we keep
        assessment fair? What counts as “student work” when tools can draft,
        translate, and restructure? And how do we maintain trust when students,
        teachers, and AI are all shaping the final submission?
        <br />
        <br />
        This site isn&apos;t a rulebook. It&apos;s a short, story-based journey
        through real classroom dilemmas—so you can make clearer choices,
        understand the trade-offs, and try small changes tomorrow.
      </p>

      <Link
        href="/journey/1"
        className="mt-6 inline-block px-4 py-2 rounded bg-black text-white"
      >
        Start the story →
      </Link>
    </main>
  );
}
