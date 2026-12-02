import { useState } from "react";
import { PROJECT_TYPES, FEATURES, BUDGETS, TIMELINES } from "./data/blueprint";
import { calculateEstimate } from "./utils/estimate";
import EnquiryForm from "./EnquiryForm";
import "./App.css";

const STEPS = ["Project", "Features", "Budget", "Timeline", "Summary"];
const inr = (n) => "₹" + n.toLocaleString("en-IN");

function Option({ selected, onClick, title, desc }) {
  return (
    <button className={`option ${selected ? "selected" : ""}`} onClick={onClick}>
      <strong>{title}</strong>
      {desc && <span>{desc}</span>}
    </button>
  );
}

export default function App() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    typeId: null,
    featureIds: [],
    budgetId: null,
    timelineId: null,
  });

  const set = (patch) => setAnswers((a) => ({ ...a, ...patch }));
  const toggleFeature = (id) =>
    set({
      featureIds: answers.featureIds.includes(id)
        ? answers.featureIds.filter((f) => f !== id)
        : [...answers.featureIds, id],
    });

  const canNext = [
    !!answers.typeId,
    answers.featureIds.length > 0,
    !!answers.budgetId,
    !!answers.timelineId,
  ][step];

  const restart = () => {
    setAnswers({ typeId: null, featureIds: [], budgetId: null, timelineId: null });
    setStep(0);
  };

  const type = PROJECT_TYPES.find((t) => t.id === answers.typeId);
  const features = answers.typeId
    ? FEATURES[answers.typeId].filter((f) => answers.featureIds.includes(f.id))
    : [];
  const budget = BUDGETS.find((b) => b.id === answers.budgetId);
  const timeline = TIMELINES.find((t) => t.id === answers.timelineId);
  const estimate = step === 4 ? calculateEstimate(answers) : null;

  return (
    <div className="page">
      <header className="header">
        <span className="badge">PROJECT BLUEPRINT</span>
        <h1>Plan your project in 2 minutes</h1>
        <p>Answer a few questions and get a clear project brief and an indicative estimate.</p>
      </header>

      <ol className="stepper">
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? "active" : i < step ? "done" : ""}>
            <span>{i + 1}</span> {s}
          </li>
        ))}
      </ol>

      <main className="card">
        {step === 0 && (
          <>
            <h2>What do you want to build?</h2>
            <div className="grid">
              {PROJECT_TYPES.map((t) => (
                <Option
                  key={t.id}
                  title={t.label}
                  desc={t.desc}
                  selected={answers.typeId === t.id}
                  onClick={() => set({ typeId: t.id, featureIds: [] })}
                />
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2>Which features do you need?</h2>
            <p className="hint">Select all that apply.</p>
            <div className="grid">
              {FEATURES[answers.typeId].map((f) => (
                <Option
                  key={f.id}
                  title={f.label}
                  selected={answers.featureIds.includes(f.id)}
                  onClick={() => toggleFeature(f.id)}
                />
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2>What is your budget range?</h2>
            <div className="grid">
              {BUDGETS.map((b) => (
                <Option
                  key={b.id}
                  title={b.label}
                  selected={answers.budgetId === b.id}
                  onClick={() => set({ budgetId: b.id })}
                />
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2>When do you need it?</h2>
            <div className="grid">
              {TIMELINES.map((t) => (
                <Option
                  key={t.id}
                  title={t.label}
                  selected={answers.timelineId === t.id}
                  onClick={() => set({ timelineId: t.id })}
                />
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h2>Your project blueprint</h2>
            <div className="summary">
              <div><span>Project type</span><strong>{type.label}</strong></div>
              <div>
                <span>Features</span>
                <ul>{features.map((f) => <li key={f.id}>{f.label}</li>)}</ul>
              </div>
              <div><span>Budget</span><strong>{budget.label}</strong></div>
              <div><span>Timeline</span><strong>{timeline.label}</strong></div>
            </div>
            <div className="estimate">
              <p>Indicative estimate</p>
              <h3>{inr(estimate.min)} to {inr(estimate.max)}</h3>
              <p>About {estimate.weeks} weeks of work</p>
              <small className={estimate.budgetFit ? "fit" : "nofit"}>
                {estimate.budgetFit
                  ? "This looks like it fits your budget."
                  : "This may exceed your budget. Consider fewer features or a flexible timeline."}
              </small>
            </div>
            <p className="disclaimer">
              A rule-based indicative range, not a quotation. Final pricing is confirmed after a discovery call.
            </p>

            <EnquiryForm
              blueprint={{
                projectType: type.label,
                features: features.map((f) => f.label),
                budget: budget.label,
                timeline: timeline.label,
                estimateMin: estimate.min,
                estimateMax: estimate.max,
                weeks: estimate.weeks,
              }}
            />
          </>
        )}

        <div className="actions">
          {step > 0 && <button className="ghost" onClick={() => setStep(step - 1)}>Back</button>}
          {step < 4 && (
            <button className="primary" disabled={!canNext} onClick={() => setStep(step + 1)}>
              Continue
            </button>
          )}
          {step === 4 && <button className="ghost" onClick={restart}>Start over</button>}
        </div>
      </main>
    </div>
  );
}