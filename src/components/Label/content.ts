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
 * Other placeholders in the pattern are dropped.
 */
export function valueText(
  value: FieldValue | undefined,
  field?: Field | undefined
): string {
  if (!value) return '';
  if (!value.statements) return value.text ?? '';
  const format: SdsFormat =
    field?.source.type === 'sds' ? (field.source.format ?? {}) : {};
  const items = format.limit
    ? value.statements.slice(0, format.limit)
    : value.statements;
  const pattern = format.pattern ?? '{text}';
  return items
    .map((s) =>
      pattern
        .replace(/\{(\w+)\}/g, (_, key: string) =>
          key === 'code' ? (s.code ?? '') : key === 'text' ? s.text : ''
        )
        .trim()
    )
    .join(format.join ?? '\n');
}

/** One line of a text element's content, filled. `field` is true for a line that is only a field's value. */
export interface TextLine {
  text: string;
  field: boolean;
}

/**
 * Content with every placeholder replaced by its value, line by line. Missing values become empty.
 * A statement list that is empty drops its line and the bracketed heading right above it, if there is one,
 * so a template like 「【廃棄】\n{{p_disposal}}」 prints nothing for an SDS without disposal statements.
 */
export function resolveLines(
  content: string,
  values: LabelValues['values'],
  fields: Field[] = []
): TextLine[] {
  const fill = (line: string) =>
    line.replace(PLACEHOLDER, (_, key: string) =>
      valueText(
        values[key],
        fields.find((f) => f.key === key)
      )
    );
  const lines: (TextLine & { heading: boolean })[] = [];
  for (const line of content.split('\n')) {
    const keys = placeholderKeys(line);
    const onlyFields = keys.length > 0 && !line.replace(PLACEHOLDER, '').trim();
    const text = fill(line);
    if (
      onlyFields &&
      !text.trim() &&
      keys.every((k) => isStatementList(k, fields))
    ) {
      if (lines[lines.length - 1]?.heading) lines.pop();
      continue;
    }
    lines.push({
      text,
      field: onlyFields,
      heading: keys.length === 0 && HEADING.test(line),
    });
  }
  return lines.map(({ text, field }) => ({ text, field }));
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
