import HomeShell from "../../components/HomeShell";
import { Analytics } from "@vercel/analytics/next"

export const metadata = {
  title: "KironX",
  description:
    "KironX helps you grow your X account by understanding your content, your audience, and where to engage, without bots or spam.",
};

export default async function LandingPage() {
  return (
    <main className="bg-stone-950 min-h-screen">
      <h1 className="sr-only">KironX – Organic Growth Intelligence for X</h1>
      <h2 className="sr-only">Grow on X without bots</h2>
      <p className="sr-only">
        KironX helps you grow your X account by understanding your content, your
        audience, and where to engage — without bots, spam, or automation.
      </p>
      <ul className="sr-only">
        <li>Find high-signal conversations</li>
        <li>Get engagement suggestions</li>
        <li>Understand your positioning</li>
      </ul>
      <a
        className="sr-only"
        href="https://x.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit X
      </a>

      <Analytics />
      <HomeShell />
    </main>
  );
}
