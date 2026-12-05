import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RelatedActs } from './RelatedActs';

const DATA = {
  corpusDate: '2026-12-05',
  acts: {
    ksh: {
      outgoing: [
        { id: 'act:kc', label: 'Kodeks cywilny', outside: false, count: 3, types: { posilkowe: 1, odeslanie: 2 }, sample: { type: 'posilkowe', from: 'ksh', article: '2', quote: 'stosuje się przepisy Kodeksu cywilnego' } },
        { id: 'ext:x', label: 'Ustawa o czymś', outside: true, count: 1, types: { odeslanie: 1 }, sample: { type: 'odeslanie', from: 'ksh', article: '5', quote: 'ustawy o czymś' } }
      ],
      incoming: [],
      gaps: ['art. 596–609']
    }
  }
};

function show(slug: string, ok = true) {
  const fetchMock = vi.fn(() => Promise.resolve({ ok, status: ok ? 200 : 500, json: () => Promise.resolve(DATA) }));
  vi.stubGlobal('fetch', fetchMock);
  render(
    <MemoryRouter>
      <RelatedActs slug={slug} />
    </MemoryRouter>
  );
  return fetchMock;
}

function open() {
  const details = screen.getByText('Powiązane akty').closest('details')!;
  details.open = true;
  fireEvent(details, new Event('toggle'));
}

afterEach(() => vi.unstubAllGlobals());

describe('RelatedActs', () => {
  it('nie pobiera danych przed rozwinięciem', () => {
    expect(show('ksh')).not.toHaveBeenCalled();
  });

  it('pokazuje cytat, typ, lukę i oznaczenie „poza korpusem”', async () => {
    show('ksh');
    open();
    await waitFor(() => expect(screen.getByRole('link', { name: 'Kodeks cywilny' })).toHaveAttribute('href', '/akty/kc'));
    expect(screen.getByText(/stosuje się przepisy Kodeksu cywilnego/)).toBeInTheDocument();
    expect(screen.getByText(/posiłkowe: 1/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'art. 2' })).toHaveAttribute('href', '/akty/ksh#art-2');
    expect(screen.getByText(/poza korpusem/)).toBeInTheDocument();
    expect(screen.getByText(/art\. 596–609/)).toBeInTheDocument();
    expect(screen.getByText(/Brak pozycji nie oznacza braku związku/)).toBeInTheDocument();
  });
});
