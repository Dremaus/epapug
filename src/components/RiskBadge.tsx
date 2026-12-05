import type { RiskLevel } from '../lib/types';

export default function RiskBadge({ risk }: { risk: RiskLevel }) {
  if (risk === 'standard') return <span className="tag">ryzyko standardowe</span>;
  if (risk === 'elevated') return <span className="tag tag-warn">wymaga weryfikacji</span>;
  return <span className="badge-risk">wysokie ryzyko</span>;
}
