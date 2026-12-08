import { Navigate } from 'react-router-dom';
import VersusPanel from '../components/VersusPanel';
import { VERSUS_WEB_ENABLED } from '../lib/versus';

export default function AskPage() {
  if (!VERSUS_WEB_ENABLED) return <Navigate replace to="/" />;
  return (
    <section>
      <p className="eyebrow">Versus</p>
      <VersusPanel />
    </section>
  );
}
