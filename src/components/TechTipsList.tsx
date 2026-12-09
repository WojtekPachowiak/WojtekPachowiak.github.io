import type TechTip from "../types/tip.ts";

export default function TechTipsList(tips: TechTip[]) {
  return (
    <ul>
      {tips.map((tip) => (
        <li>
          <strong>{tip.id}</strong> [{tip.date}] <strong>{tip.title}</strong>
          {tip.description}
        </li>
      ))}
    </ul>
  );
}
