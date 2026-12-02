export type CopyFactFinding = { kind: "price" | "promotion" | "rating" | "credential" | "result"; token: string };

const CLAIM_PATTERNS: Array<{ kind: CopyFactFinding["kind"]; regex: RegExp }> = [
  { kind: "price", regex: /(?:[$€£]\s?\d+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?\s?(?:CAD|USD|EUR))\b/gi },
  { kind: "promotion", regex: /(\b\d+\s?%\s?(?:off|discount)?\b|\b(?:free|save|half price|buy one get one|sale|discount)\b|(?:免费|折扣|优惠|特价|买一送一|第二件|赠品))/gi },
  { kind: "rating", regex: /(\b\d(?:\.\d)?\s?(?:\/\s?5|stars?|star rating)\b|(?:五星|好评率|评分\s?\d))/gi },
  { kind: "credential", regex: /(\b(?:licensed|certified|insured|award[- ]winning|accredited)\b|(?:持牌|认证|获奖|资质|执照|保险))/gi },
  { kind: "result", regex: /(\b(?:guaranteed?|increase[sd]?\s+(?:sales|revenue|traffic)|#1|number one|best in town)\b|(?:保证|提升销量|业绩增长|第一名|最佳|行业领先))/gi },
];

export function findUnsupportedCopyClaims(texts: string[], sourceFacts: string[]): CopyFactFinding[] {
  const source = sourceFacts.join(" ").normalize("NFKC").toLowerCase();
  const findings: CopyFactFinding[] = [];
  for (const text of texts) for (const { kind, regex } of CLAIM_PATTERNS) {
    for (const match of text.matchAll(regex)) {
      const token = match[0].normalize("NFKC").toLowerCase();
      if (source.includes(token)) continue;
      findings.push({ kind, token: match[0] });
    }
  }
  return findings;
}
