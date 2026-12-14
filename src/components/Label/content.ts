import type { Field, FieldValue, LabelValues, SdsFormat } from './spec-types';

/** A fixed line that is only a bracketed title, like 【廃棄】. */
const HEADING = /^\s*[【［[〔].*[】］\]〕]\s*$/;

const PLACEHOLDER = /\{\{\s*([a-z][a-z0-9_]*)\s*\}\}/g;

/** Field keys used in a text element's content, in order. */
export function placeholderKeys(content: string): string[] {
  return Array.from(content.matchAll(PLACEHOLDER), (m) => m[1] ?? '');
}

/**
 * The text a field puts on the label. Statements follow the field's SDS format
 * (pattern with {code} and {text}, limit, join); without one they go one per line.
 * `tight` joins them with the format's joinWhenTight instead, where it has one.
 * Other placeholders in the pattern are dropped.
 */
export function valueText(
  value: FieldValue | undefined,
  field?: Field | undefined,
  tight = false
): string {
  if (!value) return '';
  if (!value.statements) return value.text ?? '';
  const format: SdsFormat =
    field?.source.type === 'sds' ? (field.source.format ?? {}) : {};
  const items = format.limit
    ? value.statements.slice(0, format.limit)
    : value.statements;
  const pattern = format.pattern ?? '{text}';
  const texts = items.map((s) =>
    pattern
      .replace(/\{(\w+)\}/g, (_, key: string) =>
        key === 'code' ? (s.code ?? '') : key === 'text' ? s.text : ''
      )
      .trim()
  );
  if (tight && format.joinWhenTight) return runOn(texts, format.joinWhenTight);
  return texts.join(format.join ?? '\n');
}

/** Joins items with `join`, without repeating its mark after an item that already ends with it (「。」 + 「。」). */
function runOn(texts: string[], join: string): string {
  const mark = join.trimEnd();
  return texts
    .filter((text) => text)
    .reduce((all, text, i) => {
      if (i === 0) return text;
      const sep = mark && all.endsWith(mark) ? join.slice(mark.length) : join;
      return all + sep + text;
    }, '');
}

/** Whether a content's lists can run on more tightly (a field in it has joinWhenTight). */
export function canRunOn(content: string, fields: Field[] = []): boolean {
  return placeholderKeys(content).some((key) => {
    const source = fields.find((f) => f.key === key)?.source;
    return source?.type === 'sds' && !!source.format?.joinWhenTight;
  });
}

/** One line of a text element's content, filled. `field` is true for a line that is only a field's value. */
export interface TextLine {
  text: string;
  field: boolean;
  /** A list run on in one paragraph (`tight`), which may break across columns. */
  runOn?: boolean;
}

/**
 * Content with every placeholder replaced by its value, line by line. Missing values become empty.
 * A statement list that is empty drops its line. A bracketed heading drops too when nothing is left below it
 * (up to the next heading),
 * so a template like 「【廃棄】\n{{p_disposal}}」 prints nothing for an SDS without disposal statements.
 */
export function resolveLines(
  content: string,
  values: LabelValues['values'],
  fields: Field[] = [],
  tight = false
): TextLine[] {
  const fill = (line: string) =>
    line.replace(PLACEHOLDER, (_, key: string) =>
      valueText(
        values[key],
        fields.find((f) => f.key === key),
        tight
      )
    );
  const rows = content.split('\n').map((line) => {
    const keys = placeholderKeys(line);
    const onlyFields = keys.length > 0 && !line.replace(PLACEHOLDER, '').trim();
    const text = fill(line);
    const runOn = tight && canRunOn(line, fields);
    return {
      text,
      field: onlyFields,
      runOn,
      heading: keys.length === 0 && HEADING.test(line),
      dropped:
        onlyFields &&
        !text.trim() &&
        keys.every((k) => isStatementList(k, fields)),
    };
  });
  // A heading goes when its part had an empty statement list and nothing else is left in it.
  rows.forEach((row, i) => {
    if (!row.heading) return;
    const next = rows.findIndex((r, j) => j > i && r.heading);
    const part = rows.slice(i + 1, next < 0 ? undefined : next);
    if (
      part.some((r) => r.dropped) &&
      !part.some((r) => !r.dropped && r.text.trim())
    )
      row.dropped = true;
  });
  return rows
    .filter((r) => !r.dropped)
    .map(({ text, field, runOn }) =>
      runOn ? { text, field, runOn } : { text, field }
    );
}

function isStatementList(key: string, fields: Field[]): boolean {
  return fields.find((f) => f.key === key)?.kind === 'statement_list';
}

/** Content with every placeholder replaced by its value. Missing values become empty. */
export function resolveContent(
  content: string,
  values: LabelValues['values'],
  fields: Field[] = []
): string {
  return resolveLines(content, values, fields)
    .map((l) => l.text)
    .join('\n');
}
