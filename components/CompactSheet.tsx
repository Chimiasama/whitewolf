import { RitualHelp } from './RitualReference';
import { W5GiftReference } from './W5GiftReference';
import { SheetIdentity, SheetTraitColumns } from './ClassicSheetUI';
import {useQuickRoll} from '../lib/rollContext';
import {PdfButton} from './PdfButton';
import {lunaFormHealth, trackCapacity, trackRemaining} from '../lib/damage';
import {LegacyLoresheets} from './LegacyLoresheets';
import {HelpLabel} from './HelpLabel';
import {HuntingReference} from './HuntingReference';
import {V5_LORESHEETS} from '../data/v5Loresheets';
import React from "react";
import { Character, GameType, Attribute } from "../types";
import { useI18n } from "../lib/i18n";
import { W5_GIFTS } from "../data/w5";
import { aAttributeList, aSkillList, fnGetAuspiceDetails, fnGetClanDetails, fnGetDisciplineDetails, fnGetPredatorTypes, fnGetTribeDetails } from "../constants";
import { StorySummary } from "./CharacterStory";
export function CompactSheet({
  character: c,
  onChange,
  onSave,
  onBack,
}: {
  character: Character;
  onChange: (key: keyof Character, value: number) => void;
  onSave?: () => void;
  onBack?: () => void;
}) {
  const { t } = useI18n();
  const quickRoll=useQuickRoll();
  const wolf = c.gameType === GameType.Werewolf;
  const disciplines = fnGetDisciplineDetails(t);
  const predator = !wolf && c.predatorType ? fnGetPredatorTypes(t).find(p => p.id === c.predatorType) : undefined;
  const health = trackCapacity(c, 'health');
  const willpower = trackCapacity(c, 'willpower');
  const formHealth = lunaFormHealth(c);
  const tracks: [string, keyof Character, number, number][] = [
    ["Vitalidade", "health", trackRemaining(c,'health'), health],
    ["Força de Vontade", "willpower", trackRemaining(c,'willpower'), willpower],
    ...(wolf
      ? [
          ["Fúria", "rage", c.rage, 5],
          ["Harano", "harano", c.harano, 5],
          ["Hauglosk", "hauglosk", c.hauglosk, 5],
        ]
      : [
          ["Fome", "hunger", c.hunger, 5],
          ["Humanidade", "humanity", c.humanity, 10],
        ]),
  ] as any;
  return (
    <article aria-label="Ficha compacta" className="space-y-5">
      <div className="flex flex-wrap gap-3 justify-between">
        <div>
          <h2 className="text-2xl">{c.name || "Sem nome"}</h2>

        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="border rounded p-2" onClick={onBack}>
            Início
          </button>
          <PdfButton character={c}/>
          <button type="button" className="border rounded p-2" onClick={onSave}>
            Salvar ficha
          </button>
        </div>
      </div>
      {quickRoll&&<button type="button" className="min-h-11 rounded border p-3" onClick={()=>quickRoll({kind:'willpower'})}>Testar Força de Vontade</button>}
      {predator && <section aria-label="Predador e caçada">
        <h3>Tipo de predador</h3>
        <HelpLabel title={'Caçada: '+predator.name} content={<HuntingReference predator={predator}/>}>{predator.name}</HelpLabel>
      </section>}
      <SheetIdentity fields={[
        ['Conceito', c.concept],
        ['Clã', !wolf && c.clan ? fnGetClanDetails(t)[c.clan]?.name : undefined],
        ['Tribo', wolf && c.tribe ? fnGetTribeDetails(t)[c.tribe]?.name : undefined],
        ['Augúrio', wolf && c.auspice ? fnGetAuspiceDetails(t)[c.auspice]?.name : undefined],
        ['Seita ou facção', c.chronicle?.faction], [wolf ? 'Mentor' : 'Senhor', wolf ? c.mentor : c.sire],
      ]} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tracks.map(([label, key, value, max]) => (
          <section key={key} className="rounded border border-gray-600 p-3">
            <h3>{label}</h3>
            <div className="mt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                aria-label={`Diminuir ${label}`}
                className="rounded border px-3 py-1 disabled:opacity-40"
                disabled={value <= 0}
                onClick={() => onChange(key, Math.max(0, value - 1))}
              >
                −
              </button>
              <output aria-label={`${label} atual`}>
                {value} / {max}
              </output>
              <button
                type="button"
                aria-label={`Aumentar ${label}`}
                className="rounded border px-3 py-1 disabled:opacity-40"
                disabled={value >= max}
                onClick={() => onChange(key, Math.min(max, value + 1))}
              >
                +
              </button>
            </div>
          </section>
        ))}
      </div>
      <SheetTraitColumns title="Atributos" groups={{
        Físicos: aAttributeList.slice(0, 3), Sociais: aAttributeList.slice(3, 6), Mentais: aAttributeList.slice(6),
      }} render={key => <li className="flex justify-between gap-2" key={key}>
        <span>{t('attributes.list.' + key)}</span><span>{c.attributes[key as Attribute]}</span>
      </li>} />
      <SheetTraitColumns title="Habilidades com pontos" groups={{
        Físicas: aSkillList.slice(0, 9), Sociais: aSkillList.slice(9, 18), Mentais: aSkillList.slice(18),
      }} render={key => {
        const dots = c.skills[key as keyof typeof c.skills];
        const name = t('skills.list.' + key);
        return dots > 0 && <li className="flex justify-between items-center gap-2" key={key}>
          <button type="button" className="min-h-11 text-left" aria-label={'Rolar ' + name}
            onClick={() => quickRoll?.({ kind: 'skill', skill: key as keyof typeof c.skills })}>{name}</button>
          <span>{dots}</span>
        </li>;
      }} />
      <section>
        <h3>{wolf ? "Dons" : "Disciplinas e poderes"}</h3>
        <ul>
          {wolf
            ? (c.gifts || []).map((g) => {
                const name = W5_GIFTS.find((gift) => gift.id === g.id)?.name ?? g.id;
                return <li key={g.id}><HelpLabel title={name} content={<W5GiftReference id={g.id} />}>{name}</HelpLabel></li>;
              })
            : Object.entries(c.disciplines)
                .filter(([, n]) => n > 0)
                .map(([k, n]) => (
                  <li key={k}>
                    {disciplines[k]?.name || k} {n} ·{" "}
                    {(c.disciplinePowers[k] || [])
                      .map(
                        (id) =>
                          disciplines[k]?.powers.find((p) => p.id === id)
                            ?.name || id,
                      )
                      .join(", ")}
                  </li>
                ))}
        </ul>
      </section>
      {c.rituals.length > 0 && (
        <section>
          <h3>{wolf ? "Ritos" : "Rituais"}</h3>
          <ul>
            {c.rituals.map((r) => (
              <li key={r.id}>{wolf ? r.name : <RitualHelp ritual={r} />}</li>
            ))}
          </ul>
        </section>
      )}
      <StorySummary character={c} />
      <LegacyLoresheets character={c}/>
      {c.loresheets.length>0&&<section><h3>Fichas de Conhecimento</h3><ul>{c.loresheets.filter(l=>V5_LORESHEETS.some(s=>s.id===l.id)).map(l=><li key={l.id+":"+l.level}>{V5_LORESHEETS.find(s=>s.id===l.id)?.name} · {l.level}</li>)}</ul></section>}
      {c.narrative && (
        <details>
          <summary>Narrativa do NPC</summary>
          <p>{c.narrative.role}</p>
          <p>{c.narrative.motivation}</p>
          <p>{c.narrative.secret}</p>
          <p>{c.narrative.relationship}</p>
          <p>{c.narrative.hook}</p>
        </details>
      )}
      <details>
        <summary>Recursos e especializações</summary>
        {formHealth && <p>Vitalidade por forma · {Object.entries(formHealth).map(([form, maximum]) => `${form} ${maximum}`).join(' · ')}</p>}
        <ul>
          {[...c.advantages, ...c.flaws].map((v, i) => (
            <li key={i}>
              {v.name} {v.cost}
            </li>
          ))}
          {c.specialties.map((v, i) => (
            <li key={i}>
              {t("skills.list." + v.skill)}: <em>{v.name}</em>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}
