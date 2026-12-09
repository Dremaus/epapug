import { describeDataError } from '../lib/load-error';

export default function LoadErrorNotice({
  error,
  onRetry,
  subject = 'danych',
}: {
  error: unknown;
  onRetry: () => void;
  subject?: string;
}) {
  return (
    <div className="error-box" role="alert">
      <p>{describeDataError(error, subject)}</p>
      <button type="button" className="btn btn-secondary" onClick={onRetry}>
        Ponów
      </button>
    </div>
  );
}
