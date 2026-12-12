"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
// Editor de gema de um dos oito vasos do Gem Atelier (Winter Update 2026): a qualidade é a do vaso
// (lesser, regular ou greater) e os mods são escolhidos pelos ícones oficiais. Sem afinidade de domínio e sem Vessel Resonance.

import { WodIcon } from "@/components/WodIcons";
import { GEM_ITEM, GEM_RECS } from "@/data/gem-data";
import { WOD_BASIC, formatGem, shortName, supremeEffect, supremeName } from "@/data/wod-strings";
import type { WodVocId } from "@/data/wod-vocs";
import { wikiImage } from "@/lib/md5";

const SIZES = [
  { label: "Lesser", prefix: "Lesser ", mods: "1 mod básico" },
  { label: "Regular", prefix: "", mods: "2 mods básicos" },
  { label: "Greater", prefix: "Greater ", mods: "2 básicos e 1 supremo" },
];

const basicLabel = (m: any) => m.effects.map((e: any) => `${formatGem(WOD_BASIC[e.id]?.[1] ?? "", e.value)} ${WOD_BASIC[e.id]?.[0] ?? ""}`).join(" / ");

function Picker({
  items,
  value,
  onPick,
  sheet,
  label,
  rec,
  disabled,
}: {
  items: { id: number; title: string }[];
  value: number;
  onPick: (id: number) => void;
  sheet: "basic" | "supreme";
  label: string;
  rec: (id: number) => boolean;
  disabled?: boolean;
}) {
  return (
    <div className={disabled ? "opacity-40 pointer-events-none" : ""}>
      <div className="font-bold text-[11px] mb-0.5">{label}</div>
      <div className="flex flex-wrap gap-1">
        <button
          type="button"
          title="nenhum"
          onClick={() => onPick(-1)}
          className={`w-[34px] h-[34px] rounded border text-[10px] ${value < 0 ? "border-[#ffd700] bg-[#4a3a22] text-[#ffd700]" : "border-[#5f4d41] bg-[#1b140f] text-[#9a917c]"}`}
        >
          —
        </button>
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            title={it.title + (rec(it.id) ? " · sugerido" : "")}
            onClick={() => onPick(it.id)}
            className={`relative w-[34px] h-[34px] grid place-items-center rounded border ${value === it.id ? "border-[#ffd700] bg-[#4a3a22]" : "border-[#5f4d41] bg-[#1b140f] hover:border-[#b98a5a]"}`}
          >
            <WodIcon sheet={sheet} index={it.id} size={28} />
            {rec(it.id) && <span className="absolute -top-1.5 -right-1 text-[#ffd700] text-[11px] [text-shadow:0_1px_1px_#000]">★</span>}
          </button>
        ))}
      </div>
      {value >= 0 && <div className="text-[11px] mt-0.5">{items.find((i) => i.id === value)?.title}</div>}
    </div>
  );
}

export default function GemEditor({
  v,
  voc,
  basic1,
  basic2,
  supremeAvail,
  modChange,
}: {
  v: any;
  voc: WodVocId;
  basic1: any[];
  basic2: any[];
  supremeAvail: number[];
  modChange: (pos: number, value: number) => void;
}) {
  // qualidade do vaso: 0 = lesser (1 mod), 1 = regular (2 mods), 2 = greater (2 básicos + 1 supremo)
  const ql = v.vesselLevel as number;
  const slots = ql + 1;
  const tier = SIZES[ql];
  const gem = GEM_ITEM[voc];
  const recs = GEM_RECS[voc];
  const recBasic = (id: number) => recs.basic.some((r) => r.basic?.includes(id));
  const recSup = (id: number) => recs.supreme.some((r) => r.supreme?.(supremeName(id), supremeEffect(id, 0)));

  const suggest = () => {
    const m1 = [37, 31, 30].find((id) => recBasic(id) && basic1.some((m) => m.id === id)) ?? basic1[0]?.id;
    if (m1 !== undefined) modChange(1, m1);
    if (slots >= 2) {
      const m2 = basic2.find((m) => m.id === 3)?.id ?? basic2[0]?.id;
      if (m2 !== undefined) modChange(2, m2);
    }
    if (slots >= 3) {
      const s = supremeAvail.find((id) => recSup(id));
      if (s !== undefined) modChange(3, s);
    }
  };
  const clear = () => {
    if (v.keySupremeMod >= 0) modChange(3, -1);
    if (v.keyBasicMod2 >= 0) modChange(2, -1);
    if (v.keyBasicMod1 >= 0) modChange(1, -1);
  };

  return (
    <div className="space-y-2 mt-1">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="flex items-center gap-1 rounded border border-[#5f4d41] bg-[#1b140f] text-[#ffd700] px-1.5 py-0.5 text-[11px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={wikiImage(`${tier.prefix}${gem} Gem`)} alt="" width={28} height={28} style={{ imageRendering: "pixelated" }} />
          {tier.prefix}
          {gem} Gem
        </span>
        <button type="button" className="tc-btn !py-0.5" onClick={suggest}>
          ★ Sugestão
        </button>
        {(v.keyBasicMod1 >= 0 || v.keySupremeMod >= 0) && (
          <button type="button" className="tc-btn tc-btn-danger !py-0.5" onClick={clear}>
            tirar a gema
          </button>
        )}
      </div>
      <div className="text-[11px] muted">
        Vaso {v.id + 1}: aceita só gema {tier.label.toLowerCase()} ({tier.mods}).{" "}
        {v.isUnlocked ? <span className="good">Liberado.</span> : <span className="warn">Ainda fechado: precisa de mais um perk Gem Vessel cheio na roda. A gema fica guardada, mas não conta.</span>}
      </div>
      <div>
        <Picker
          label="Mod básico 1"
          sheet="basic"
          items={basic1.map((m) => ({ id: m.id, title: basicLabel(m) }))}
          value={v.keyBasicMod1}
          onPick={(id) => modChange(1, id)}
          rec={recBasic}
        />
      </div>
      {slots >= 2 && (
        <Picker
          label="Mod básico 2 (só resistências)"
          sheet="basic"
          items={basic2.map((m) => ({ id: m.id, title: basicLabel(m) }))}
          value={v.keyBasicMod2}
          onPick={(id) => modChange(2, id)}
          rec={recBasic}
          disabled={v.keyBasicMod1 < 0}
        />
      )}
      {slots >= 3 && (
        <Picker
          label="Mod supremo"
          sheet="supreme"
          items={supremeAvail.map((id) => ({ id, title: `${shortName(supremeName(id))}: ${supremeEffect(id)}` }))}
          value={v.keySupremeMod}
          onPick={(id) => modChange(3, id)}
          rec={recSup}
          disabled={v.keyBasicMod2 < 0}
        />
      )}
      <p className="muted text-[10px]">
        ★ mods que o TibiaPal recomendava antes do Winter Update 2026. Mods básicos com o valor do grau IV e supremos com o do grau I, como no planner oficial. Cada upgrade
        de grau de mod no Fragment Workshop dá +5 de vida, mana e capacidade. As resistências somadas das gemas param em 30% por elemento.
      </p>
    </div>
  );
}
