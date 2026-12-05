import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ChunkErrorBoundary from './ChunkErrorBoundary';

function Boom(): never {
  throw new Error('Failed to fetch dynamically imported module: /assets/data-templates.js');
}

describe('ChunkErrorBoundary', () => {
  it('pokazuje komunikat i przycisk ponowienia zamiast białego ekranu, gdy część aplikacji się nie wczyta', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <ChunkErrorBoundary>
        <Boom />
      </ChunkErrorBoundary>
    );
    expect(screen.getByRole('alert')).toHaveTextContent(/Nie udało się wczytać tej części aplikacji/);
    expect(screen.getByRole('button', { name: 'Spróbuj ponownie' })).toBeInTheDocument();
    spy.mockRestore();
  });

  it('renderuje dzieci, gdy nie ma błędu', () => {
    render(
      <ChunkErrorBoundary>
        <p>treść</p>
      </ChunkErrorBoundary>
    );
    expect(screen.getByText('treść')).toBeInTheDocument();
  });
});
