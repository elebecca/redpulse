import {
  activePlayersCard,
  registrationsCard,
  firstTimeDepositorsCard,
} from '@/data/players';

import { PlayerTrendChart } from '@/components/players/player-trend-chart';
import type { PlayersSummaryResponse, PlayerTrendPoint } from '@/types/players';

import { KpiCard } from '@/components/dashboard/kpi-card';
import { auth } from '@/auth';

function getComparison(value: number, previousValue: number) {
  if (previousValue === 0) {
    return 0;
  }

  return Number((((value - previousValue) / previousValue) * 100).toFixed(1));
}

export default async function PlayersPage() {
  const session = await auth();

  if (!session?.accessToken) {
    return <p>Unauthorized.</p>;
  }

  const response = await fetch('http://backend:3001/players/summary', {
    headers: {
      Authorization: `Bearer ${session.accessToken}`,
    },
  });

  if (!response.ok) {
    return <p>Players data is currently unavailable.</p>;
  }

  const summary: PlayersSummaryResponse = await response.json();
  const trendResponse = await fetch(
    'http://backend:3001/players/trend?metric=activePlayers',
    {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    },
  );

  if (!trendResponse.ok) {
    return <p>Players trend data is currently unavailable.</p>;
  }

  const trend: PlayerTrendPoint[] = await trendResponse.json();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <KpiCard
          {...activePlayersCard}
          value={summary.activePlayers.value}
          comparison={getComparison(
            summary.activePlayers.value,
            summary.activePlayers.previousValue,
          )}
        />

        <KpiCard
          {...registrationsCard}
          value={summary.registrations.value}
          comparison={getComparison(
            summary.registrations.value,
            summary.registrations.previousValue,
          )}
        />

        <KpiCard
          {...firstTimeDepositorsCard}
          value={summary.firstTimeDepositors.value}
          comparison={getComparison(
            summary.firstTimeDepositors.value,
            summary.firstTimeDepositors.previousValue,
          )}
        />
      </div>

      <PlayerTrendChart data={trend} />
    </div>
  );
}
