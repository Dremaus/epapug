import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ArticleCommentary } from './ArticleCommentary';
import type { ArticleCommentaryEntry } from '../lib/types';

const entry: ArticleCommentaryEntry = {
  number: '23',
  status: 'expert',
  specific: true,
  sources: [
    {
      id: 'test-source',
      type: 'specialist',
      tier: 'expert',
      scope: 'single',
      matched: 'art. 23 KC',
      title: 'Kodeks cywilny. Komentarz',
      author: 'E. Gniewek',
      institution: 'C.H. Beck',
      year: '2023',
      url: 'https://example.org/komentarz',
      doiIsbn: '978-83-0000-000-0',
      legalStatus: 'persuasive',
      quote: 'Publikacja omawia ochronę dóbr osobistych.',
      analysis: 'Wskazanie dotyczy art. 23 i 24 KC.',
      limitations: 'Opis wydawcy, nie pełna teza.'
    }
  ]
};

describe('ArticleCommentary', () => {
  it('pokazuje status, cytat, link i ograniczenia', () => {
    render(
      <MemoryRouter>
        <ArticleCommentary entry={entry} actShort="Kodeks cywilny" articleNumber="23" sourceUrl="https://isap.sejm.gov.pl/" />
      </MemoryRouter>
    );

    expect(screen.getByText(/Komentarz ekspercki/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Kodeks cywilny. Komentarz' })).toHaveAttribute(
      'href',
      'https://example.org/komentarz'
    );
    expect(screen.getByText(/Publikacja omawia ochronę dóbr osobistych/)).toBeInTheDocument();
    expect(screen.getByText(/Ograniczenia: Opis wydawcy/)).toBeInTheDocument();
    expect(screen.getByText(/978-83-0000-000-0/)).toBeInTheDocument();
  });

  it('oznacza wpis zakresowy jako wskazanie, nie tezę', () => {
    const rangeEntry: ArticleCommentaryEntry = {
      ...entry,
      status: 'pointer',
      specific: false,
      sources: [{ ...entry.sources[0], scope: 'range', matched: 'art. 922–1030 KC' }]
    };

    render(
      <MemoryRouter>
        <ArticleCommentary
          entry={rangeEntry}
          actShort="Kodeks cywilny"
          articleNumber="950"
          sourceUrl="https://isap.sejm.gov.pl/"
        />
      </MemoryRouter>
    );

    expect(screen.getByText(/Wskazanie publikacji \(zakres\)/)).toBeInTheDocument();
    expect(screen.getByText(/Publikacja obejmuje ten obszar, ale nie mamy tezy/)).toBeInTheDocument();
  });

  it('jawnie pokazuje brak komentarza zamiast go wymyślać', () => {
    render(
      <MemoryRouter>
        <ArticleCommentary
          actShort="Kodeks karny"
          articleNumber="148"
          sourceUrl="https://isap.sejm.gov.pl/"
        />
      </MemoryRouter>
    );

    expect(screen.getByText(/Brak komentarza/)).toBeInTheDocument();
    expect(screen.getByText(/To luka w pokryciu/)).toBeInTheDocument();
    expect(screen.getByText(/Nie uzupełniamy braków tekstem generowanym na żądanie/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Jak działa warstwa komentarzy' })).toHaveAttribute(
      'href',
      '/komentarze'
    );
  });

  it('pokazuje komentarz otwarty z autorem i licencją Apache-2.0', () => {
    render(
      <MemoryRouter>
        <ArticleCommentary
          openEntry={{
            heading: 'Art. 148',
            chapter: '05-rozdzial.md',
            text: 'Artykuł 148 otwiera rozdział XIX części szczególnej Kodeksu karnego.\n\nTyp podstawowy obejmuje zabójstwo.',
            url: 'https://github.com/LexaurinTheDog/Komentar-PL-KK-553-1997/blob/HEAD/05-rozdzial.md'
          }}
          openSource={{
            name: 'Open Commentary',
            author: 'Vojtěch Říha',
            license: 'Apache-2.0',
            url: 'https://open-commentary.com/pl',
            repo: 'https://github.com/LexaurinTheDog/Komentar-PL-KK-553-1997',
            note: 'Komentarz otwarty: opracowanie adwokata z użyciem AI, bez recenzji.'
          }}
          actShort="Kodeks karny"
          articleNumber="148"
          sourceUrl="https://isap.sejm.gov.pl/"
        />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Komentarz otwarty' })).toBeInTheDocument();
    expect(screen.getByText(/Vojtěch Říha/)).toBeInTheDocument();
    expect(screen.getByText(/Artykuł 148 otwiera rozdział XIX/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Licencja Apache-2.0' })).toHaveAttribute(
      'href',
      '/licenses/Apache-2.0.txt'
    );
  });

  it('odróżnia błąd rejestru od braku źródła', () => {
    render(
      <MemoryRouter>
        <ArticleCommentary
          actShort="Kodeks karny"
          articleNumber="148"
          sourceUrl="https://isap.sejm.gov.pl/"
          registryState="error"
        />
      </MemoryRouter>
    );

    expect(screen.getByText(/Rejestr niedostępny/)).toBeInTheDocument();
    expect(screen.getByText(/To błąd techniczny, nie brak źródła/)).toBeInTheDocument();
    expect(screen.queryByText(/To luka w pokryciu/)).not.toBeInTheDocument();
  });
});
