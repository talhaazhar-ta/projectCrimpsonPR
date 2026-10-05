type Step = string | { label: string; text: string };
type Props = {
  steps: Step[];
  /** Read out as the list's name, e.g. "Marketing funnel". */
  label: string;
  /** `funnel`: bars that narrow. `line`: a connected row. `stack`: a vertical chain with descriptions. */
  variant?: "funnel" | "line" | "stack";
  /** Final step, set apart from the chain (stack only). */
  result?: { label: string; text: string };
};

/** One ordered sequence, drawn three ways: the growth funnel, the podcast pipeline and the campaign chain. */
export default function FlowDiagram({ steps, label, variant = "line", result }: Props) {
  return (
    <div className={`cr-flow cr-flow--${variant} cr-reveal`}>
      <ol aria-label={label} style={{ ["--n" as string]: steps.length }}>
        {steps.map((s, i) => {
          const item = typeof s === "string" ? { label: s, text: "" } : s;
          return (
            <li key={item.label} style={{ ["--i" as string]: i }}>
              <span className="cr-flow__no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="cr-flow__label">{item.label}</span>
              {item.text && <span className="cr-flow__text">{item.text}</span>}
            </li>
          );
        })}
      </ol>
      {result && (
        <p className="cr-flow__result">
          <span className="cr-flow__label">{result.label}</span>
          <span className="cr-flow__text">{result.text}</span>
        </p>
      )}
    </div>
  );
}
