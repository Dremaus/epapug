import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import DisclaimerGate from './DisclaimerGate';

describe('blokada startowa', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('blokuje aplikację bez zaznaczenia checkboxa', async () => {
    const onAccepted = vi.fn();
    render(<DisclaimerGate onAccepted={onAccepted} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    const button = screen.getByRole('button', { name: 'Kontynuuj' });
    expect(button).toBeDisabled();
    expect(localStorage.getItem('epapug.disclaimer.consent')).toBeNull();
    expect(onAccepted).not.toHaveBeenCalled();
  });

  it('po zaznaczeniu i akceptacji wywołuje zgodę i zapisuje audyt', async () => {
    const user = userEvent.setup();
    const onAccepted = vi.fn();
    render(<DisclaimerGate onAccepted={onAccepted} />);
    await user.click(screen.getByRole('checkbox'));
    const button = screen.getByRole('button', { name: 'Kontynuuj' });
    expect(button).toBeEnabled();
    await user.click(button);
    await waitFor(() => expect(onAccepted).toHaveBeenCalledTimes(1));
    expect(localStorage.getItem('epapug.disclaimer.consent')).toContain('"version":"1.0"');
    expect(localStorage.getItem('epapug.audit')).toContain('disclaimer_accept');
  });
});
