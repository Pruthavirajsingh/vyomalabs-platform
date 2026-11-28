"""Calibrate exported Vyoma Predict similarities against REAL anonymous ratings.

No placeholder human data, rounding of expected scores, or in-sample validation.
Uses Python's standard library. The web application itself runs inside Next.js.
"""
import argparse
import json
import math


def ssr_probs(scores, temperature, method="paper"):
    if len(scores) != 5 or not all(math.isfinite(v) for v in scores) or temperature <= 0:
        raise ValueError("Expected five finite similarities and positive temperature")
    low, high = min(scores), max(scores)
    if high - low < 1e-12:
        return [0.2] * 5
    logs = [(v - high) / temperature for v in scores] if method == "softmax" else [math.log(v - low) / temperature if v > low else -math.inf for v in scores]
    peak = max(logs)
    weights = [math.exp(v - peak) for v in logs]
    return [v / sum(weights) for v in weights]


def ks_similarity(ratings, probabilities):
    if not ratings or any(type(v) is not int or v < 1 or v > 5 for v in ratings):
        raise ValueError("Human ratings must be nonempty integer values from 1 to 5")
    real_cdf = synthetic_cdf = distance = 0
    for i in range(5):
        real_cdf += ratings.count(i + 1) / len(ratings)
        synthetic_cdf += probabilities[i]
        distance = max(distance, abs(real_cdf - synthetic_cdf))
    return 1 - distance


def pearson(a, b):
    if len(a) < 3 or len(a) != len(b):
        return None
    ma, mb = sum(a) / len(a), sum(b) / len(b)
    xx, yy = sum((v-ma)**2 for v in a), sum((v-mb)**2 for v in b)
    if xx < 1e-12 or yy < 1e-12:
        return None
    return sum((x-ma)*(y-mb) for x, y in zip(a, b)) / math.sqrt(xx*yy)


def report(study, human, temperature):
    rows = []
    for item in human:
        responses = [r for r in study["result"]["reactions"] if r["conceptId"] == item["conceptId"]]
        if not responses:
            raise ValueError("Unknown concept in human benchmark")
        distributions = [ssr_probs(r["similarities"], temperature, study["input"]["mapping"]) for r in responses]
        distribution = [sum(p[i] for p in distributions)/len(distributions) for i in range(5)]
        similarity = ks_similarity(item["ratings"], distribution)
        rows.append({"conceptId": item["conceptId"], "humanN": len(item["ratings"]), "humanMean": sum(item["ratings"])/len(item["ratings"]), "syntheticMean": sum((i+1)*p for i, p in enumerate(distribution)), "ks": similarity})
    return {"rows": rows, "meanKS": sum(r["ks"] for r in rows)/len(rows), "correlation": pearson([r["humanMean"] for r in rows], [r["syntheticMean"] for r in rows])}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--study", required=True, help="Exported predict-study.json")
    parser.add_argument("--human", required=True, help="JSON array of conceptId, ratings")
    parser.add_argument("--train", required=True, nargs="+", help="Training concept IDs; leave at least one held out")
    args = parser.parse_args()
    with open(args.study, encoding="utf-8-sig") as stream:
        study = json.load(stream)
    with open(args.human, encoding="utf-8-sig") as stream:
        human = json.load(stream)
    if not human or len({r["conceptId"] for r in human}) != len(human):
        raise ValueError("Benchmark concepts must be unique and nonempty")
    known = {c["id"] for c in study["input"]["concepts"]}
    if not set(args.train).issubset(known) or any(r["conceptId"] not in known for r in human):
        raise ValueError("Unknown concept identifier")
    training = [r for r in human if r["conceptId"] in args.train]
    held_out = [r for r in human if r["conceptId"] not in args.train]
    if not training or not held_out:
        raise ValueError("Use disjoint nonempty training and held-out concepts")
    low, high = (0.1, 5) if study["input"]["mapping"] == "paper" else (0.01, 0.5)
    candidates = [low*(high/low)**(i/60) for i in range(61)]
    best = max(candidates, key=lambda t: report(study, training, t)["meanKS"])
    print(json.dumps({"studyId": study["id"], "mode": study["input"]["mode"], "mapping": study["input"]["mapping"], "temperature": best, "training": report(study, training, best), "heldOut": report(study, held_out, best), "notice": "Exploratory benchmark only. Demo similarities do not validate a consumer model. Pearson is null when not estimable; this is not correlation attainment."}, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
