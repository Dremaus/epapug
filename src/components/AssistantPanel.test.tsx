import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import AssistantPanel from './AssistantPanel';

function json(body: unknown, status = 200, type = 'application/json'): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: new Headers({ 'content-type': type }),
    json: async () => body,
  } as Response;
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.head.querySelectorAll('meta[name="epapug-assistant"]').forEach((meta) => meta.remove());
});

describe('AssistantPanel', () => {
  it('bez konfiguracji ukrywa formularz i nie wysyła pytania', async () => {
    const fetchMock = vi.fn(async () => json({ configured: false }));
    vi.stubGlobal('fetch', fetchMock);
    render(<AssistantPanel />);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(screen.queryByTestId('assistant-panel')).toBeNull();
    expect(fetchMock).toHaveBeenCalledWith('/api/assistant/status', expect.anything());
  });

  it('meta content=false ukrywa panel bez żadnego zapytania', () => {
    const meta = document.createElement('meta');
    meta.name = 'epapug-assistant';
    meta.content = 'false';
    document.head.append(meta);
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    render(<AssistantPanel />);
    expect(screen.queryByTestId('assistant-panel')).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
    meta.remove();
  });

  it('meta content=true pokazuje panel bez zapytania o status', () => {
    const meta = document.createElement('meta');
    meta.name = 'epapug-assistant';
    meta.content = 'true';
    document.head.append(meta);
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    render(<AssistantPanel />);
    expect(screen.getByTestId('assistant-panel')).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
    meta.remove();
  });

  it('fallback SPA (200 text/html) traktuje jak brak konfiguracji', async () => {
    const fetchMock = vi.fn(async () => json('<!doctype html>', 200, 'text/html'));
    vi.stubGlobal('fetch', fetchMock);
    render(<AssistantPanel />);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(screen.queryByTestId('assistant-panel')).toBeNull();
  });

  it('po konfiguracji pokazuje jedną funkcję i wynik ze źródłem', async () => {
    const fetchMock = vi.fn(async (url: string) => {
      if (url.endsWith('/status')) return json({ configured: true });
      return json({ answer: 'Poprawiona struktura.', sources: [{ label: 'kpa art. 1', href: '/akty/kpa#art-1' }] });
    });
    vi.stubGlobal('fetch', fetchMock);
    render(<AssistantPanel />);
    const textarea = await screen.findByLabelText('Tekst do poprawy');
    fireEvent.change(textarea, { target: { value: 'Tekst do poprawy' } });
    fireEvent.click(screen.getByRole('button', { name: 'Popraw strukturę tekstu' }));
    await waitFor(() => expect(screen.getByTestId('assistant-result')).toBeTruthy());
    expect(screen.getByText('Poprawiona struktura.')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'kpa art. 1' })).toHaveAttribute('href', '/akty/kpa#art-1');
  });

  it('brak źródeł pokazuje dokładnie "brak źródła"', async () => {
    const fetchMock = vi.fn(async (url: string) => {
      if (url.endsWith('/status')) return json({ configured: true });
      return json({ answer: 'Coś', sources: [] });
    });
    vi.stubGlobal('fetch', fetchMock);
    render(<AssistantPanel />);
    fireEvent.change(await screen.findByLabelText('Tekst do poprawy'), { target: { value: 'Tekst' } });
    fireEvent.click(screen.getByRole('button', { name: 'Popraw strukturę tekstu' }));
    await waitFor(() => expect(screen.getByTestId('assistant-result')).toBeTruthy());
    expect(within(screen.getByTestId('assistant-result')).getByText('brak źródła')).toBeTruthy();
  });

  it('503 pokazuje komunikat o chwilowej niedostępności', async () => {
    const fetchMock = vi.fn(async (url: string) => {
      if (url.endsWith('/status')) return json({ configured: true });
      return json({ error: 'assistant_unavailable' }, 503);
    });
    vi.stubGlobal('fetch', fetchMock);
    render(<AssistantPanel />);
    fireEvent.change(await screen.findByLabelText('Tekst do poprawy'), { target: { value: 'Tekst' } });
    fireEvent.click(screen.getByRole('button', { name: 'Popraw strukturę tekstu' }));
    expect(await screen.findByTestId('assistant-error')).toHaveTextContent('Asystent chwilowo niedostępny');
  });
});
