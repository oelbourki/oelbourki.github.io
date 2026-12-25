import React, { useRef, useState } from 'react';
import { Link } from 'gatsby';
import styled from 'styled-components';

/** Worked example. Every company and document here is invented. */
const steps = [
  {
    name: 'Read',
    title: 'Split by clause, not by length',
    text:
      'Documents are cut where the contract cuts them: at sections and clauses, with tables kept apart. A clause chopped in half loses the condition that matters.',
  },
  {
    name: 'Connect',
    title: 'One company, one node',
    text:
      'The loan says “Ltd” and the deed says “Limited”. They are the same borrower. Miss that, and the path from the loan to its guarantor disappears.',
  },
  {
    name: 'Retrieve',
    title: 'Search three ways at once',
    text:
      'Vector search finds meaning and full text finds exact words. Here both also bring back the wrong guarantee. Only the graph ties the right one to this loan.',
  },
  {
    name: 'Rerank',
    title: 'Keep less',
    text:
      'A second model reads each passage against the question and keeps the two that answer it. Less context costs less and leaves fewer ways to be wrong.',
  },
  {
    name: 'Answer',
    title: 'Show the evidence',
    text:
      'Each statement points to the passage behind it. If the evidence is thin, the system should say so instead of filling the gap.',
  },
];

const documents = [
  {
    title: 'Loan agreement, page 12',
    passages: [
      {
        id: 'loan',
        text: ['The Harbour Street loan is made to ', 'Aldgate Property Ltd', ', the Borrower.'],
        found: 'vector, full text',
        rank: 2,
      },
      {
        id: 'repay',
        text: ['The Borrower shall repay the loan in full on 30 June 2031.'],
        found: 'vector',
      },
    ],
  },
  {
    title: 'Guarantee deed, page 3',
    passages: [
      {
        id: 'deed',
        text: [
          'Meridian Holdings SA',
          ' guarantees all obligations of ',
          'Aldgate Property Limited',
          '.',
        ],
        names: [0, 2],
        found: 'vector, full text, graph',
        rank: 1,
      },
    ],
  },
  {
    title: 'Lease guarantee, page 1',
    passages: [
      {
        id: 'lease',
        text: ['Norvane Bank SA guarantees the rent due from Quay Tower Ltd.'],
        found: 'vector, full text',
      },
    ],
  },
];

const Figure = styled.section`
  background: var(--panel);
  padding: 32px 0 40px;

  .question {
    margin: 2px 0 20px;
    max-width: none;
    font-size: var(--size-lead);
    font-weight: 700;
    line-height: 1.3;
  }

  .tabs {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    border-bottom: 2px solid var(--ink);
  }

  .tabs button {
    padding: 11px 4px;
    border: 0;
    background: none;
    font-weight: 600;
    text-align: center;
  }

  .tabs button:hover {
    background: var(--ground);
  }

  .tabs button[aria-selected='true'] {
    background: var(--ink);
    color: var(--ground);
  }

  .stage {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 3fr) minmax(0, 4fr);
    gap: 32px;
    padding-top: 28px;
  }

  .sheet {
    background: var(--ground);
    padding: 12px 16px 14px;
  }

  .sheet + .sheet {
    margin-top: 12px;
  }

  .sheet h3,
  .graph h3 {
    margin-bottom: 6px;
    color: var(--soft);
    font-size: var(--size-small);
    font-weight: 500;
    letter-spacing: 0;
  }

  .passage {
    margin: 0;
    padding: 6px 10px;
    border-left: 3px solid transparent;
    line-height: 1.45;
    transition: opacity 0.2s;
  }

  .passage.split {
    border-left-color: var(--ink);
  }

  .passage.split + .passage.split {
    margin-top: 8px;
  }

  .passage.dropped {
    opacity: 0.45;
    text-decoration: line-through;
  }

  .passage small {
    display: block;
    color: var(--soft);
    font-size: var(--size-small);
  }

  .passage b {
    font-weight: 700;
    box-shadow: inset 0 -2px 0 var(--ink);
  }

  .graph ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .graph li {
    padding: 10px 14px;
    border: 2px solid var(--ink);
    background: var(--ground);
    font-weight: 600;
    line-height: 1.3;
  }

  .graph li.link {
    position: relative;
    padding: 12px 0 12px 18px;
    margin-left: 24px;
    border-width: 0 0 0 2px;
    background: none;
    color: var(--soft);
    font-size: var(--size-small);
    font-weight: 400;
  }

  .graph.waiting li {
    border-color: var(--line);
    border-style: dashed;
    background: none;
    color: transparent;
  }

  .graph.walked li:not(.link) {
    background: var(--ink);
    color: var(--ground);
  }

  .why h3 {
    margin-bottom: 8px;
  }

  .answer {
    display: grid;
    grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
    gap: 12px 32px;
    align-items: end;
    margin-top: 24px;
    padding-top: 20px;
    border-top: 2px solid var(--ink);
  }

  .answer p {
    font-size: var(--size-lead);
    line-height: 1.45;
    min-height: 2.9em;
  }

  .answer sup {
    font-size: 0.65em;
    line-height: 0;
  }

  .answer .note {
    min-height: 0;
    color: var(--soft);
    font-size: var(--size-small);
  }

  @media (max-width: 900px) {
    padding: 24px 0 32px;

    .stage {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
      padding-top: 20px;
    }

    .why {
      order: -1;
      min-height: 170px;
    }

    .answer {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 520px) {
    .tabs {
      display: flex;
      justify-content: space-between;
    }

    .tabs button {
      padding: 12px 4px;
      font-size: var(--size-small);
    }
  }
`;

const Trace = () => {
  // Open on the finished answer: it is the point, and it works without JavaScript.
  const [step, setStep] = useState(4);
  const tabs = useRef([]);

  const onKeyDown = event => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) {
      return;
    }
    event.preventDefault();
    const next = (step + move + steps.length) % steps.length;
    setStep(next);
    tabs.current[next].focus();
  };

  const passage = ({ id, text, names = [1], found, rank }) => {
    const kept = Boolean(rank);
    const body = text.map((part, i) => {
      const isName = text.length > 1 && names.includes(i);
      return step === 1 && isName ? <b key={part}>{part}</b> : part;
    });
    const notes = {
      2: `Found by ${found}`,
      3: kept ? `Kept, rank ${rank}` : 'Dropped',
      4: kept ? `Source ${id === 'loan' ? 1 : 2}` : null,
    };
    const state = [step === 0 && 'split', step >= 3 && !kept && 'dropped'].filter(Boolean);

    return (
      <p key={id} className={['passage', ...state].join(' ')}>
        {step === 4 && kept ? <mark>{body}</mark> : body}
        {notes[step] && <small>{notes[step]}</small>}
      </p>
    );
  };

  const graphState = step === 0 ? 'waiting' : step === 2 || step === 4 ? 'walked' : '';

  return (
    <Figure aria-labelledby="trace-question">
      <div className="wrap">
        <p className="soft">Follow one question from the documents to the answer. Pick a step.</p>
        <h2 className="question" id="trace-question">
          Who guarantees the Harbour Street loan?
        </h2>

        <div className="tabs" role="tablist" aria-label="Pipeline steps">
          {steps.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`trace-tab-${i}`}
              aria-selected={step === i}
              aria-controls="trace-panel"
              tabIndex={step === i ? 0 : -1}
              ref={el => (tabs.current[i] = el)}
              onKeyDown={onKeyDown}
              onClick={() => setStep(i)}>
              {name}
            </button>
          ))}
        </div>

        <div id="trace-panel" role="tabpanel" aria-labelledby={`trace-tab-${step}`}>
          <div className="stage">
            <div>
              {documents.map(({ title, passages }) => (
                <div className="sheet" key={title}>
                  <h3>{title}</h3>
                  {passages.map(passage)}
                </div>
              ))}
            </div>

            <div className={`graph ${graphState}`} aria-hidden={step === 0}>
              <h3>Knowledge graph</h3>
              <ol>
                <li>Harbour Street loan</li>
                <li className="link">lent to</li>
                <li>Aldgate Property</li>
                <li className="link">guaranteed by</li>
                <li>Meridian Holdings SA</li>
              </ol>
            </div>

            <div className="why" aria-live="polite">
              <h3>{steps[step].title}</h3>
              <p>{steps[step].text}</p>
            </div>
          </div>

          <div className="answer">
            {step === 4 ? (
              <p>
                Meridian Holdings SA. The loan was made to Aldgate Property
                <sup>1</sup>, and Meridian guarantees all of Aldgate’s obligations
                <sup>2</sup>.
              </p>
            ) : (
              <p className="soft">No answer yet. The evidence comes first.</p>
            )}
            <p className="note">
              An example with invented companies, based on my GraphRAG engine for financial
              documents. <Link to="/writing/graphrag-production">Read how it works</Link>
            </p>
          </div>
        </div>
      </div>
    </Figure>
  );
};

export default Trace;
