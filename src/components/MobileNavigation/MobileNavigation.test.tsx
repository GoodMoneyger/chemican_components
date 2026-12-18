import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { MobileNavigation } from './MobileNavigation';

const menuButton = (html: string) =>
  html.match(/<button [^>]*>.*?<\/button>/)?.[0] ?? '';

describe('MobileNavigation openMenuIndicator', () => {
  it('shows no dot on the menu button by default', () => {
    const html = renderToStaticMarkup(
      <MobileNavigation>{null}</MobileNavigation>
    );

    const button = menuButton(html);

    expect(button).toContain('<span class="sr-only">メニューを開く</span>');
    expect(button).not.toContain('data-slot="indicator"');
  });

  it('shows a dot hidden from assistive technology on the menu button', () => {
    const html = renderToStaticMarkup(
      <MobileNavigation openMenuIndicator openMenuLabel="未読あり">
        {null}
      </MobileNavigation>
    );
    const button = menuButton(html);

    expect(button).toMatch(/<span aria-hidden="true" data-slot="indicator"/);
    expect(button).toContain('<span class="sr-only">未読あり</span>');
  });
});
