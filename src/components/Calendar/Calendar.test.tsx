import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Calendar } from './Calendar';

const render = (props: React.ComponentProps<typeof Calendar> = {}) =>
  renderToStaticMarkup(
    <Calendar defaultMonth={new Date(2025, 5, 1)} {...props} />
  );

const dayCell = (html: string, isoDate: string) =>
  html.match(new RegExp(`<td [^>]*data-day="${isoDate}"[^>]*>.*?</td>`))?.[0] ??
  '';

describe('Calendar', () => {
  it('styles a day past maxDate as disabled, over the default day color', () => {
    const html = render({ maxDate: new Date(2025, 5, 15) });

    const disabled = dayCell(html, '2025-06-16');
    expect(disabled).toContain('data-disabled="true"');
    expect(disabled).toContain('!text-body-disabled');
    expect(disabled).toMatch(/<button [^>]*disabled=""/);

    const enabled = dayCell(html, '2025-06-15');
    expect(enabled).not.toContain('data-disabled');
    expect(enabled).not.toContain('text-body-disabled');
  });

  it('stops a disabled day from looking clickable', () => {
    const html = render({ minDate: new Date(2025, 5, 10) });

    const disabled = dayCell(html, '2025-06-09');
    expect(disabled).toContain('[&amp;&gt;button]:!cursor-not-allowed');
    expect(disabled).toContain('[&amp;&gt;button]:hover:bg-transparent');
  });

  it('shows the footer under the grid as a status message', () => {
    const html = render({ footer: 'Pick a date up to June 15' });

    expect(html).toMatch(
      /<\/table>.*<div [^>]*role="status"[^>]*>Pick a date up to June 15<\/div>/
    );
  });

  it('renders no footer by default', () => {
    expect(render()).not.toMatch(/<\/table>.*role="status"/);
  });
});
