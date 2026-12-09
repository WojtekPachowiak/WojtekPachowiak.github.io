import techTipsJsonl from "./assets/tech_tips.jsonl?raw";
import type TechTip from "./types/tip";

const techTips: TechTip[] = techTipsJsonl
  .trim()
  .split("\n")
  .map((line) => JSON.parse(line) as TechTip);


export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
      <ul>
        {techTips.map((tip: TechTip) => (
          <li key={tip.id}>
            <strong>{tip.id}</strong> [{tip.date}] <strong>{tip.title}</strong>
            {tip.description}
          </li>
        ))}
      </ul>
    </main>
  );
}
