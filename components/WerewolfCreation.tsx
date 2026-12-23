import React, { useState } from "react";
import { Character } from "../types";
import { W5_GIFTS, W5_TRIBES, W5_RITES, w5GiftIdentity } from "../data/w5";
import { CreationTabs } from "./CreationTabs";
import { W5GiftReference } from "./W5GiftReference";
import { W5RiteReference } from "./W5RiteReference";
import { CatalogPicker } from "./CatalogPicker";
import {
  W5_WYRMTIDE_GIFTS,
  W5_WYRMTIDE_LORESHEETS,
  W5_WYRMTIDE_TALISMANS,
  wyrmtideSourceUrl,
} from "../data/w5Wyrmtide";
export function WerewolfCreation({
  character: c,
  onChange,
}: {
  character: Character;
  onChange: (key: keyof Character, value: any) => void;
}) {
  const [active, setActive] = useState("native");
  const tribe = W5_TRIBES[c.tribe];
  const names = { glory: "Glória", honor: "Honra", wisdom: "Sabedoria" };
  return (
    <section className="space-y-5">
      <p className="text-sm text-gray-300">
        Escolha um Dom de cada origem e um Rito. Você pode resolver as escolhas
        depois.
      </p>
      <CreationTabs
        active={active}
        onChange={setActive}
        items={[
          { id: "native", label: "Dom nativo" },
          { id: "auspice", label: "Dom do augúrio" },
          { id: "tribe", label: "Dom da tribo" },
          { id: "rite", label: "Rito" },
          { id: "renown", label: "Renome" },
        ]}
      >
        {(key) =>
          key === "renown" ? (
            <div className="space-y-4">
              {tribe ? (
                <>
                  <p>
                    Patrono: {tribe.patron}. Concede 2 pontos em{" "}
                    {names[tribe.renown]}.
                  </p>
                  <label className="block">
                    Onde colocar o ponto adicional?
                    <select
                      className="block w-full bg-gray-900 p-3 rounded mt-2"
                      value={
                        Object.entries(c.renown).find(
                          ([k, v]) => k !== tribe.renown && v === 1,
                        )?.[0] || ""
                      }
                      onChange={(e) =>
                        onChange("renown", {
                          glory: 0,
                          honor: 0,
                          wisdom: 0,
                          [tribe.renown]: 2,
                          ...(e.target.value ? { [e.target.value]: 1 } : {}),
                        })
                      }
                    >
                      <option value="">Decidir depois</option>
                      {Object.entries(names)
                        .filter(([id]) => id !== tribe.renown)
                        .map(([id, name]) => (
                          <option key={id} value={id}>
                            {name}
                          </option>
                        ))}
                    </select>
                  </label>
                </>
              ) : (
                <p>
                  Escolha uma tribo na etapa Natureza para conhecer o patrono e
                  seu Renome.
                </p>
              )}
            </div>
          ) : key === "rite" ? (
            <CatalogPicker
              label="Rito inicial"
              selected={c.rituals.map((r) => r.id)}
              options={W5_RITES.map((r) => ({
                id: r.id,
                name: r.name,
                summary: "Rito de W5",
                details: <W5RiteReference id={r.id} />,
              }))}
              onToggle={(id) =>
                onChange(
                  "rituals",
                  c.rituals.some((r) => r.id === id)
                    ? []
                    : W5_RITES.filter((r) => r.id === id),
                )
              }
            />
          ) : (key === "tribe" && !c.tribe) ||
            (key === "auspice" && !c.auspice) ? (
            <p>
              Escolha {key === "tribe" ? "a tribo" : "o augúrio"} na etapa
              Natureza para ver os Dons disponíveis.
            </p>
          ) : (
            <CatalogPicker
              key={key}
              label={`Dom ${key === "native" ? "nativo" : key === "tribe" ? "da tribo" : "do augúrio"}`}
              selected={(c.gifts || [])
                .filter((g) => g.origin === key)
                .map((g) => g.id)}
              options={W5_GIFTS.filter(
                (g) =>
                  g.origin === key &&
                  (key === "native" ||
                    g.owner === (key === "tribe" ? c.tribe : c.auspice)),
              ).map((g) => ({
                id: g.id,
                name: g.name,
                summary: g.summary,
                unavailable:
                  (c.gifts||[]).some(x=>x.origin!==key&&w5GiftIdentity(x.id)===w5GiftIdentity(g.id))?'Este Dom já foi escolhido por outra origem.':g.totalRenown > 3
                    ? `Exige Renome total ${g.totalRenown}.`
                    : undefined,
                details: (
                  <>
                    <p>Renome total mínimo: {g.totalRenown}</p>
                    <W5GiftReference id={g.id} />
                  </>
                ),
              }))}
              onToggle={(id) =>
                onChange("gifts", [
                  ...(c.gifts || []).filter((g) => g.origin !== key),
                  ...((c.gifts || []).some((g) => g.id === id)
                    ? []
                    : [{ id, origin: key }]),
                ])
              }
            />
          )
        }
      </CreationTabs>
      <details className="rounded border border-amber-900/60 bg-gray-900/50 p-3 text-sm text-gray-200">
        <summary className="cursor-pointer font-semibold text-amber-200">
          Wyrmtide — Suplemento (8 Dons, 6 Talismãs e 3 Fichas de Conhecimento)
        </summary>
        <div className="mt-3 space-y-5">
          <p className="text-xs text-gray-400">
            Conteúdo opcional do suplemento Wyrmtide traduzido integralmente para consulta e uso com aprovação do Narrador. Dons marcados como contaminados pela Wyrm podem atrair escrutínio da seita.
          </p>
          <div className="space-y-3">
            <h4 className="font-bold text-amber-100">Dons contaminados pela Wyrm</h4>
            {W5_WYRMTIDE_GIFTS.map((g) => (
              <details key={g.id} className="rounded border border-gray-800 bg-gray-950/60 p-2">
                <summary className="cursor-pointer font-medium">
                  {g.name} ({g.owner === "native" ? "Nativo" : g.owner} · Renome {g.totalRenown})
                </summary>
                <div className="mt-2 space-y-1 text-xs text-gray-300">
                  <p>{g.description}</p>
                  <p>
                    <strong>Renome:</strong>{" "}
                    {g.renown === "glory" ? "Glória" : g.renown === "honor" ? "Honra" : "Sabedoria"}{" "}
                    · <strong>Custo:</strong> {g.cost} · <strong>Ação:</strong> {g.action} ·{" "}
                    <strong>Parada:</strong> {g.pool} · <strong>Duração:</strong> {g.duration}
                  </p>
                  <p><strong>Sistema:</strong> {g.system}</p>
                  <a className="underline text-amber-300" href={wyrmtideSourceUrl(g.line)} target="_blank" rel="noreferrer">
                    Abrir trecho do livro (Wyrmtide, p. {g.page})
                  </a>
                </div>
              </details>
            ))}
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-amber-100">Talismãs</h4>
            {W5_WYRMTIDE_TALISMANS.map((item) => (
              <details key={item.id} className="rounded border border-gray-800 bg-gray-950/60 p-2">
                <summary className="cursor-pointer font-medium">
                  {item.name} ({'•'.repeat(item.dots)}{item.tainted ? " · Wyrm" : ""})
                </summary>
                <div className="mt-2 space-y-1 text-xs text-gray-300">
                  <p>{item.description}</p>
                  <p><strong>Sistema:</strong> {item.system}</p>
                  <a className="underline text-amber-300" href={wyrmtideSourceUrl(item.line)} target="_blank" rel="noreferrer">
                    Abrir trecho do livro (Wyrmtide, p. {item.page})
                  </a>
                </div>
              </details>
            ))}
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-amber-100">Fichas de Conhecimento (Loresheets)</h4>
            {W5_WYRMTIDE_LORESHEETS.map((sheet) => (
              <details key={sheet.id} className="rounded border border-gray-800 bg-gray-950/60 p-2">
                <summary className="cursor-pointer font-medium">{sheet.name}</summary>
                <div className="mt-2 space-y-2 text-xs text-gray-300">
                  <p>{sheet.description}</p>
                  {sheet.adversaryNote && <p className="text-amber-200">{sheet.adversaryNote}</p>}
                  <ul className="space-y-1">
                    {sheet.levels.map((lv) => (
                      <li key={lv.level}>
                        <strong>{'•'.repeat(lv.level)} {lv.name}:</strong> {lv.description}
                      </li>
                    ))}
                  </ul>
                  <a className="underline text-amber-300" href={wyrmtideSourceUrl(sheet.line)} target="_blank" rel="noreferrer">
                    Abrir trecho do livro (Wyrmtide, p. {sheet.page})
                  </a>
                </div>
              </details>
            ))}
          </div>
        </div>
      </details>
      <details className="text-sm text-gray-400">
        <summary>Sobre este catálogo</summary>
        <p>
          Catálogo completo do livro básico de W5 (Dons, Ritos, Tribos e Augúrios) com referências
          integrais em português, além do suplemento opcional Wyrmtide. Confira condições específicas
          da crônica com o Narrador.
        </p>
      </details>
    </section>
  );
}
