"""Analiza grafu ePapug biblioteką graphify (skill graphify, kroki 4-6), bez ekstrakcji LLM.

Wejście to wyłącznie docs/GRAPH.json (parser deterministyczny). Nowelizacje są pominięte,
bo ponad tysiąc liści „akt zmieniający” zasłania powiązania między dokumentami.
Uruchom:  python scripts/graphify-export.py
"""
import json
from collections import Counter
from pathlib import Path

from graphify.analyze import god_nodes, surprising_connections
from graphify.build import build_from_json
from graphify.cluster import cluster, score_all
from graphify.export import to_json

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "graphify"

graph = json.loads((ROOT / "docs" / "GRAPH.json").read_text(encoding="utf-8"))
labels_by_id = {n["id"]: n["label"] for n in graph["nodes"]}
pairs = Counter(
    (e["from"], e["to"], e["type"]) for e in graph["edges"] if e["type"] != "nowelizacja" and e["from"] != e["to"]
)
# Jedna krawędź na parę dokumentów: typ najbardziej szczegółowy.
rank = ["nadrzednosc", "pierwszenstwo_umowy_przed_ustawa", "posilkowe", "odpowiednie", "wylaczenie", "w_zwiazku",
        "zrodla_prawa", "podstawa_wzoru", "podstawa_procedury", "zrodlo_dotyczy", "odeslanie"]
best = {}
for (src, dst, kind), count in sorted(pairs.items()):
    key = tuple(sorted((src, dst)))
    current = best.get(key)
    weight = count + (current[3] if current else 0)
    if current is None or rank.index(kind) < rank.index(current[2]):
        best[key] = (src, dst, kind, weight)
    else:
        best[key] = (*current[:3], weight)

used = sorted({n for key in best for n in key})
nodes = [{"id": i, "label": labels_by_id[i], "file_type": "document", "source_file": "docs/GRAPH.json"} for i in used]
edges = [
    {"source": s, "target": t, "relation": k, "confidence": "EXTRACTED", "confidence_score": 1.0,
     "source_file": "docs/GRAPH.json", "weight": w}
    for s, t, k, w in sorted(best.values())
]

G = build_from_json({"nodes": nodes, "edges": edges, "hyperedges": []}, directed=False)
communities = cluster(G)
cohesion = score_all(G, communities)
names = {}
for cid, members in communities.items():
    acts = sorted((m for m in members if m.startswith("act_") or m.startswith("act:")), key=lambda m: -G.degree(m))
    top = acts[:2] or sorted(members, key=lambda m: -G.degree(m))[:1]
    names[cid] = " + ".join(G.nodes[m].get("label", m) for m in top)[:60]

OUT.mkdir(parents=True, exist_ok=True)
to_json(G, communities, str(OUT / "graph.json"), force=True, community_labels=names)
# Bez to_html: graphify dokłada skrypt z CDN bez SRI (docs/THREAT_MODEL.md, T15).

gods = god_nodes(G)
surprises = surprising_connections(G, communities)
lines = [
    "# Analiza graphify (poziom dokumentów)",
    "",
    "> Generowane: `python scripts/graphify-export.py` z `docs/GRAPH.json`. Bez LLM (0 tokenów), bez nowelizacji.",
    "> Graf nieskierowany, jedna krawędź na parę dokumentów. Skupienia to statystyka połączeń, **nie** kwalifikacja prawna.",
    "",
    f"Węzły: {G.number_of_nodes()}, krawędzie: {G.number_of_edges()}, skupienia: {len(communities)}.",
    "",
    "## God nodes (najwięcej połączeń)",
    "",
]
lines += [f"- {g.get('label', g.get('id'))}: {g.get('degree', g.get('edges'))}" for g in gods]
lines += ["", "## Skupienia (co najmniej 8 węzłów)", "", "| Skupienie | Węzły | Spójność |", "| --- | ---: | ---: |"]
lines += [f"| {names[c]} | {len(m)} | {cohesion[c]} |" for c, m in sorted(communities.items(), key=lambda x: -len(x[1])) if len(m) >= 8]
lines += ["", "## Połączenia między skupieniami (wg graphify)", ""]
lines += [f"- {s.get('source')} — {s.get('target')} ({s.get('relation', '')})" for s in surprises] or ["- brak"]
(OUT / "GRAPH_REPORT.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"graphify: {G.number_of_nodes()} węzłów, {G.number_of_edges()} krawędzi, {len(communities)} skupień")
