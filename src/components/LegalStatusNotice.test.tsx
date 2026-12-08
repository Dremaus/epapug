import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import LegalStatusNotice from './LegalStatusNotice';

describe('status prawny na stronie publicznej', () => {
  it('pokazuje brak przeglądu prawnego i placeholder operatora', () => {
    render(
      <MemoryRouter>
        <LegalStatusNotice />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'Status prawny i operator' })).toBeInTheDocument();
    expect(screen.getByText(/po przeglądzie prawnika/i)).toBeInTheDocument();
    expect(screen.getByText(/do uzupełnienia przed publikacją/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Prywatność i dane' })).toBeInTheDocument();
  });
});
