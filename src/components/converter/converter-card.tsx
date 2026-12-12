"use client";

/**
 * The interactive converter card. This is a deliberately simple client
 * component: all state is local, initialized deterministically from the
 * converter definition (no Date.now, Math.random or locale-dependent
 * values), which keeps SSR and client markup identical and avoids
 * hydration failures. Every input/select id is derived from the unique
 * converter id, and every control has a matching <label htmlFor>.
 */

import { useMemo, useRef, useState } from "react";
import type { ConverterDef, UnitDef } from "@/data/units";
import {
  ABSOLUTE_ZERO,
  convert,
  formatCompact,
  formatResult,
} from "@/data/units";
import { ArrowLeftRight, Snowflake } from "lucide-react";

const selectClass =
  "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-sm font-medium text-zinc-900 transition focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10";

function UnitOptions({ units }: { units: UnitDef[] }) {
  // Data storage units carry an siGroup flag — group decimal (SI) and
  // binary (IEC) units in the select so the distinction is unmissable.
  const grouped = units.some((u) => u.siGroup !== undefined);
  if (!grouped) {
    return (
      <>
        {units.map((u) => (
          <option key={u.id} value={u.id}>
            {u.label}
          </option>
        ))}
      </>
    );
  }
  const si = units.filter((u) => u.siGroup === true);
  const iec = units.filter((u) => u.siGroup === false);
  return (
    <>
      <optgroup label="Decimal (SI)">
        {si.map((u) => (
          <option key={u.id} value={u.id}>
            {u.label}
          </option>
        ))}
      </optgroup>
      <optgroup label="Binary (IEC)">
        {iec.map((u) => (
          <option key={u.id} value={u.id}>
            {u.label}
          </option>
        ))}
      </optgroup>
    </>
  );
}

export type ConverterCardProps = {
  def: ConverterDef;
  /** Preset the "from" unit (defaults to the converter definition's). */
  initialFrom?: string;
  /** Preset the "to" unit (defaults to the converter definition's). */
  initialTo?: string;
  /** Preset the input value (defaults to "1"). */
  initialValue?: number | string;
  /**
   * Override the id prefix so every input/select keeps a unique DOM id
   * even when two cards render on one page (pair pages pass their pair
   * slug, e.g. "cm-to-inches"). Defaults to the converter id.
   */
  idPrefix?: string;
  /** Text for the sr-only card heading (defaults to "{def.h1} tool"). */
  heading?: string;
};

export function ConverterCard({
  def,
  initialFrom,
  initialTo,
  initialValue,
  idPrefix,
  heading,
}: ConverterCardProps) {
  const isTemperature = def.id === "temperature";
  const cid = idPrefix ?? def.id;

  const cardRef = useRef<HTMLElement | null>(null);
  const [raw, setRaw] = useState(
    initialValue === undefined ? "1" : String(initialValue)
  );
  const [fromId, setFromId] = useState(initialFrom ?? def.defaultFrom);
  const [toId, setToId] = useState(initialTo ?? def.defaultTo);

  const fromUnit = def.units.find((u) => u.id === fromId) ?? def.units[0];
  const toUnit = def.units.find((u) => u.id === toId) ?? def.units[1];

  const parsed = raw.trim() === "" ? null : Number(raw);
  const validInput = parsed !== null && Number.isFinite(parsed);

  const belowAbsoluteZero =
    isTemperature && validInput && parsed < ABSOLUTE_ZERO[fromUnit.id];

  const result = useMemo(() => {
    if (!validInput || belowAbsoluteZero) return null;
    return convert(def, parsed, fromUnit, toUnit);
  }, [def, validInput, belowAbsoluteZero, parsed, fromUnit, toUnit]);

  const formatted =
    result === null
      ? "—"
      : formatResult(result, isTemperature ? 1 : undefined);

  const subline = validInput
    ? `${formatResult(parsed)} ${fromUnit.symbol} = ${formatted} ${toUnit.symbol}`
    : "Enter a value to convert.";

  // "1 <from> = <factor> <to>" — only when the units differ AND it does not
  // duplicate the subline (which shows the same thing when the value is 1).
  let factorLine: string | null = null;
  if (fromUnit.id !== toUnit.id && parsed !== 1) {
    const one = convert(def, 1, fromUnit, toUnit);
    factorLine = `1 ${fromUnit.symbol} = ${formatCompact(
      one,
      isTemperature ? 1 : undefined
    )} ${toUnit.symbol}`;
  }

  function swap() {
    setFromId(toUnit.id);
    setToId(fromUnit.id);
  }

  function applyQuick(from: string, to: string, value: number) {
    setFromId(from);
    setToId(to);
    setRaw(String(value));
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id={`${cid}-card`}
      ref={cardRef}
      aria-labelledby={`${cid}-card-heading`}
      className="scroll-mt-28 rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(23,15,50,0.06)] sm:p-8"
    >
      <h2 id={`${cid}-card-heading`} className="sr-only">
        {heading ?? `${def.h1} tool`}
      </h2>

      {/* Quick conversions */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Common:
        </span>
        {def.quickConversions.map((q) => {
          const active = q.from === fromId && q.to === toId;
          return (
            <button
              key={q.label}
              type="button"
              onClick={() => applyQuick(q.from, q.to, q.value)}
              aria-pressed={active}
              className={
                active
                  ? "rounded-full border border-transparent bg-brand-gradient px-3.5 py-1.5 text-xs font-semibold text-white shadow transition"
                  : "rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-violet-400 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              }
            >
              {q.label}
            </button>
          );
        })}
      </div>

      {/* Input row */}
      <div className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center">
        <div>
          <label htmlFor={`${cid}-value`} className="sr-only">
            Value to convert
          </label>
          <input
            id={`${cid}-value`}
            name={`${cid}-value`}
            type="number"
            inputMode="decimal"
            autoComplete="off"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            placeholder="Enter a value"
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-lg font-semibold text-zinc-900 transition placeholder:text-base placeholder:font-normal placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10"
          />
        </div>
        <div>
          <label htmlFor={`${cid}-from`} className="sr-only">
            Convert from unit
          </label>
          <select
            id={`${cid}-from`}
            name={`${cid}-from`}
            value={fromId}
            onChange={(e) => setFromId(e.target.value)}
            className={selectClass}
          >
            <UnitOptions units={def.units} />
          </select>
        </div>
        <button
          type="button"
          onClick={swap}
          aria-label={`Swap ${def.title} conversion direction`}
          className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-transparent bg-brand-gradient text-white shadow-lg shadow-violet-500/25 transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 active:scale-95"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <div>
          <label htmlFor={`${cid}-to`} className="sr-only">
            Convert to unit
          </label>
          <select
            id={`${cid}-to`}
            name={`${cid}-to`}
            value={toId}
            onChange={(e) => setToId(e.target.value)}
            className={selectClass}
          >
            <UnitOptions units={def.units} />
          </select>
        </div>
      </div>

      {/* Result */}
      <div className="mt-5 rounded-2xl bg-[#F7F5FF] px-5 py-4 ring-1 ring-violet-200/70">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Result
        </p>
        <p className="mt-1 font-display text-4xl font-bold leading-tight sm:text-5xl">
          <span className="text-brand-gradient" data-testid="result-value">
            {formatted}
          </span>{" "}
          <span className="text-2xl font-semibold text-zinc-400 sm:text-3xl">
            {toUnit.symbol}
          </span>
        </p>
        <p className="mt-1 text-sm text-zinc-500">{subline}</p>
        {factorLine !== null && (
          <p className="mt-0.5 text-xs text-zinc-400">{factorLine}</p>
        )}
        {belowAbsoluteZero && (
          <p
            className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200"
            role="status"
          >
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            Below absolute zero — check your value.
          </p>
        )}
      </div>
    </section>
  );
}
