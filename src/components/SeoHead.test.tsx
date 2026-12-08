import { render, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import SeoHead from './SeoHead';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <SeoHead />
      <Routes>
        <Route path="*" element={<div />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('SeoHead', () => {
  it('ustawia canonical i og:url dla trasy', async () => {
    renderAt('/katalog-pism');
    await waitFor(() =>
      expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
        'https://epapug.dremauslab.pl/katalog-pism'
      )
    );
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      'https://epapug.dremauslab.pl/katalog-pism'
    );
  });

  it('nie zostawia canonical z poprzedniej trasy', async () => {
    renderAt('/');
    await waitFor(() =>
      expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://epapug.dremauslab.pl/')
    );
  });
});
