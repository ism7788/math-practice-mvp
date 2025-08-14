//src/components/ItemPlayer.tsx:
'use client';
import { useState } from 'react';
import { Item } from '@/data/items';
import { nextSmartScore } from '@/lib/score';
import TeX from '@matejmazur/react-katex';

export default function ItemPlayer({ bank }: { bank: Item[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState<0 | 1 | 2>(0);
  const [score, setScore] = useState(0);
  const [prevCorrect, setPrevCorrect] = useState(false);

  const item = bank[index];

  function submit() {
    if (!selected) return;
    const correct = selected === item.correct;
    setScore(s => nextSmartScore(s, correct, prevCorrect));
    setPrevCorrect(correct);
    setSubmitted(true);
  }
  function next() {
    setSelected(null);
    setSubmitted(false);
    setShowHint(0);
    setIndex(i => (i + 1) % bank.length);
  }

  return (
    <div className="max-w-2xl w-full mx-auto p-6 rounded-2xl border border-slate-200 shadow bg-white">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-slate-500 font-semibold">{item.item_id}</h2>
        <div className="text-sm text-slate-700">
          Smart Score: <span className="font-bold">{score}</span>/100
        </div>
      </div>

      <div className="mb-4 text-lg leading-relaxed text-slate-900">
        <span className="font-medium mr-1">Question:</span>{' '}
        <TeX>{item.stem}</TeX>
      </div>

      <div className="space-y-2">
        {item.choices.map(c => {
          const isCorrect = submitted && c.key === item.correct;
          const isWrongPick = submitted && selected === c.key && selected !== item.correct;
          return (
            <button
              type="button"
              key={c.key}
              onClick={() => setSelected(c.key)}
              className={[
                "w-full text-left p-3 rounded-xl border transition",
                selected === c.key ? "border-blue-600 ring-2 ring-blue-100" : "border-slate-300 hover:bg-slate-50",
                isCorrect ? "bg-emerald-50 border-emerald-300" : "",
                isWrongPick ? "bg-rose-50 border-rose-300" : ""
              ].join(' ')}
              disabled={submitted}
            >
              <span className="font-semibold mr-2 text-slate-800">{c.key}.</span>
              {/* render math in choices too */}
              <TeX>{c.text}</TeX>
            </button>
          );
        })}
      </div>

      {!submitted ? (
        <div className="mt-4 flex gap-2">
          {/* Submit */}
          <button
            onClick={submit}
            disabled={!selected}
            className={`px-4 py-2 rounded-xl text-white font-semibold
    ${selected ? 'bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300' : 'bg-blue-400 cursor-not-allowed'}`}
          >
            Submit
          </button>
          <button
            onClick={() => setShowHint(h => (h < 2 ? (h + 1) as 0 | 1 | 2 : h))}
            disabled={showHint >= 2}
            className={`px-4 py-2 rounded-xl font-semibold border-2
    ${showHint < 2
                ? 'border-amber-500 text-amber-700 hover:bg-amber-50 focus:ring-4 focus:ring-amber-200'
                : 'border-slate-300 text-slate-400 cursor-not-allowed'}`}
          >
            {showHint === 0 ? 'Hint 1' : showHint === 1 ? 'Hint 2' : 'No more hints'}
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="p-3 rounded-xl bg-slate-100 border border-slate-300">
            {selected === item.correct ? 'Correct!' : 'Not quite.'}
          </div>
          {selected !== item.correct && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <div className="font-semibold mb-1">Solution</div>
              <div>{item.rationale}</div>
            </div>
          )}
          <button onClick={next} className="px-4 py-2 rounded-xl bg-emerald-600 text-white">
            Next
          </button>
        </div>
      )}

      {showHint >= 1 && !submitted && (
        <div className="mt-4 p-4 rounded-xl bg-amber-50 border-2 border-amber-400">
          <div className="font-bold text-amber-900 mb-1">Hint</div>
          <div className="text-amber-800">{showHint === 1 ? item.hint1 : item.hint2}</div>
        </div>
      )}
    </div>
  );
}
