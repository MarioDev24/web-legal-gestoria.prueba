import { Icon } from "@/components/icon";
import type { FaqItem } from "@/content/types";

type FaqProps = {
  items: FaqItem[];
  group: string;
};

export function Faq({ items, group }: FaqProps) {
  return (
    <div className="faq__list">
      {items.map((item) => (
        <details className="faq__item" name={group} key={item.question}>
          <summary className="faq__question">
            {item.question}
            <Icon className="faq__icon" name="plus" size={20} />
          </summary>
          <p className="faq__answer">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
