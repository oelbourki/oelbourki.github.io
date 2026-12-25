import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

/**
 * A small, honest simulation of LLM serving. Each row is a slot on the GPU and each
 * strip is one request, one cell per token. Nothing here is a recorded benchmark.
 */
const STEP_MS = 105;
const GAP = 3;
const PER_REQUEST = 34; // tokens it takes to reach the hot end of the scale
const MAGMA = [
  '#3b1c6b',
  '#6a2180',
  '#9b2e7f',
  '#cc3f71',
  '#f1605d',
  '#fd9567',
  '#fec98d',
  '#fcf3b8',
];
const YOURS = '#ffffff';

const randomLength = () => 4 + Math.floor(Math.random() ** 2.2 * 44);

const createSim = rows => ({
  slots: Array(rows).fill(null),
  columns: [],
  yours: null,
});

const tick = (sim, continuous) => {
  const start = i => {
    if (sim.yours && sim.yours.startedAt === null) {
      sim.yours.startedAt = sim.yours.waited;
      sim.slots[i] = { left: sim.yours.length, age: 0, yours: true };
    } else {
      sim.slots[i] = { left: randomLength(), age: 0 };
    }
  };

  const batchDone = sim.slots.every(slot => !slot);
  sim.slots.forEach((slot, i) => {
    if (!slot && (continuous || batchDone)) {
      start(i);
    }
  });

  if (sim.yours && sim.yours.startedAt === null) {
    sim.yours.waited += 1;
  }

  const column = sim.slots.map(slot => (slot ? { age: slot.age, yours: slot.yours } : null));
  sim.columns.push(column);

  let finished = false;
  sim.slots = sim.slots.map(slot => {
    if (!slot) {
      return null;
    }
    if (slot.left <= 1) {
      finished = finished || Boolean(slot.yours);
      return null;
    }
    return { ...slot, left: slot.left - 1, age: slot.age + 1 };
  });
  return { busy: column.filter(Boolean).length / column.length, finished };
};

const Wrapper = styled.div`
  canvas {
    display: block;
    width: 100%;
  }

  .controls {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 20px 48px;
    align-items: start;
    padding-top: 26px;
  }

  .buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .switch {
    display: inline-flex;
    padding: 4px;
    border-radius: 10px;
    background: var(--panel);
  }

  .switch button {
    padding: 9px 15px;
    border: 0;
    border-radius: 7px;
    background: none;
    color: var(--soft);
    font-size: var(--size-small);
    font-weight: 500;
    transition: background 0.2s, color 0.2s;
  }

  .switch button[aria-pressed='true'] {
    background: var(--ink);
    color: var(--ground);
  }

  .send {
    padding: 9px 17px;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: none;
    font-size: var(--size-small);
    font-weight: 500;
  }

  .send:hover:not(:disabled) {
    border-color: var(--ink);
  }

  .send:disabled {
    color: var(--soft);
    cursor: default;
  }

  .status {
    min-height: 1.6em;
    margin: 16px 0 0;
    font-variant-numeric: tabular-nums;
  }

  .status strong {
    font-weight: 600;
  }

  .about {
    color: var(--soft);
    font-size: var(--size-small);
  }

  @media (max-width: 900px) {
    .controls {
      grid-template-columns: minmax(0, 1fr);
    }

    .status {
      min-height: 3.2em;
    }
  }
`;

const Batching = () => {
  const canvas = useRef(null);
  const live = useRef({ continuous: true });
  const [continuous, setContinuous] = useState(true);
  const [busy, setBusy] = useState(null);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const state = live.current;
    let frame = null;
    let last = 0;
    let carry = 0;
    let steps = 0;
    let visible = true;
    let recent = [];
    let size = {};

    const draw = offset => {
      const { width, cell, pitch } = size;
      ctx.clearRect(0, 0, width, size.height);
      const { columns } = state.sim;
      // The newest column slides in from the right edge.
      for (
        let c = columns.length - 1, x = width - offset * pitch;
        c >= 0 && x > -pitch;
        c--, x -= pitch
      ) {
        columns[c].forEach((token, row) => {
          if (token) {
            const heat = Math.min(token.age / PER_REQUEST, 1) * (MAGMA.length - 1);
            ctx.fillStyle = token.yours ? YOURS : MAGMA[Math.round(heat)];
          } else {
            ctx.fillStyle = '#20163a';
          }
          ctx.beginPath();
          const inset = token ? 0 : cell * 0.36;
          ctx.rect(x + inset, row * pitch + inset, cell - inset * 2, cell - inset * 2);
          ctx.fill();
        });
      }
    };

    const advance = () => {
      const { sim } = state;
      const result = tick(sim, state.continuous);
      recent.push(result.busy);
      if (recent.length > 60) {
        recent.shift();
      }
      const most = Math.ceil(size.width / size.pitch) + 2;
      if (sim.columns.length > most) {
        sim.columns.splice(0, sim.columns.length - most);
      }
      if (sim.yours) {
        const { startedAt, waited } = sim.yours;
        if (result.finished) {
          setMessage(
            `Yours is done. It waited ${startedAt} step${
              startedAt === 1 ? '' : 's'
            } for a free slot.`,
          );
          sim.yours = null;
          setSending(false);
        } else if (startedAt === null) {
          setMessage(
            `Yours is waiting for a slot: ${waited} step${waited === 1 ? '' : 's'} so far.`,
          );
        } else {
          setMessage('Yours is running, in white.');
        }
      }
      steps += 1;
      if (steps % 6 === 0) {
        setBusy(Math.round((recent.reduce((a, b) => a + b, 0) / recent.length) * 100));
      }
    };

    const reset = () => {
      const width = el.clientWidth;
      const rows = width < 700 ? 10 : 12;
      const cell = width < 700 ? 11 : 14;
      const pitch = cell + GAP;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      size = { width, cell, pitch, height: rows * pitch - GAP };
      el.style.height = `${size.height}px`;
      el.width = Math.round(width * ratio);
      el.height = Math.round(size.height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      state.sim = createSim(rows);
      setSending(false);
      setMessage('');
      recent = [];
      // Open on the contrast: old way on the left, continuous on the right.
      const total = Math.ceil(width / pitch) + 2;
      for (let i = 0; i < total; i++) {
        const mode = i > total * 0.5 && state.continuous;
        recent.push(tick(state.sim, mode).busy);
      }
      recent = recent.slice(-20);
      setBusy(Math.round((recent.reduce((a, b) => a + b, 0) / recent.length) * 100));
      draw(0);
    };

    const loop = now => {
      frame = requestAnimationFrame(loop);
      const elapsed = Math.min(now - last, 100);
      last = now;
      carry += elapsed / STEP_MS;
      while (carry >= 1) {
        advance();
        carry -= 1;
      }
      draw(carry);
    };

    const play = () => {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !still.matches) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    };

    // Without motion, jump straight to the outcome instead of animating to it.
    state.settle = () => {
      recent = [];
      if (still.matches) {
        const target = state.sim.yours;
        for (let i = 0; i < 120 && (target ? state.sim.yours : true); i++) {
          advance();
        }
        draw(0);
      }
    };

    reset();
    play();

    const resize = new ResizeObserver(() => {
      if (el.clientWidth !== size.width) {
        reset();
      }
    });
    resize.observe(el);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    watch.observe(el);
    document.addEventListener('visibilitychange', play);
    still.addEventListener?.('change', play);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      document.removeEventListener('visibilitychange', play);
      still.removeEventListener?.('change', play);
    };
  }, []);

  const choose = value => {
    live.current.continuous = value;
    setContinuous(value);
    live.current.settle();
  };

  const send = () => {
    live.current.sim.yours = { length: 26, waited: 0, startedAt: null };
    setSending(true);
    live.current.settle();
  };

  return (
    <Wrapper>
      <div
        role="img"
        aria-label="Simulation of a GPU serving language model requests. Each row is a slot and each coloured strip is a request.">
        <canvas ref={canvas} />
      </div>
      <div className="wrap controls">
        <div>
          <div className="buttons">
            <div className="switch" role="group" aria-label="Batching method">
              <button type="button" aria-pressed={!continuous} onClick={() => choose(false)}>
                Wait for the batch
              </button>
              <button type="button" aria-pressed={continuous} onClick={() => choose(true)}>
                Fill every gap
              </button>
            </div>
            <button type="button" className="send" onClick={send} disabled={sending}>
              Send a request
            </button>
          </div>
          <p className="status">
            {busy !== null && (
              <>
                <strong>{busy}%</strong> of GPU slots busy.{' '}
              </>
            )}
            <span aria-live="polite">{sending ? '' : message}</span>
            <span>{sending ? message : ''}</span>
          </p>
        </div>
        <p className="about">
          A live simulation of LLM serving. Each strip is one request, warming up as it writes. Wait
          for a whole batch and slots sit empty; fill the gaps and the same GPU does far more. With
          vLLM, dynamic batching and quantization, I got 3 times the throughput at 47% lower cost.
        </p>
      </div>
    </Wrapper>
  );
};

export default Batching;
