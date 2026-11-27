import type { SummaryCardData } from '@/types/dashboard';
import { Users, UserPlus, WalletCards } from 'lucide-react';

export const activePlayersCard: SummaryCardData = {
  icon: Users,
  title: 'Active Players',
  format: 'number',
  value: 0,
  comparison: 0,
  status: 'current',
  targetRoute: '/players',
};

export const registrationsCard: SummaryCardData = {
  icon: UserPlus,
  title: 'Registrations',
  format: 'number',
  value: 0,
  comparison: 0,
  status: 'current',
  targetRoute: '/players',
};

export const firstTimeDepositorsCard: SummaryCardData = {
  icon: WalletCards,
  title: 'First-Time Depositors',
  format: 'number',
  value: 0,
  comparison: 0,
  status: 'current',
  targetRoute: '/players',
};
