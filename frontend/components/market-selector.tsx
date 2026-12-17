'use client';

import { useState } from 'react';
import { Globe, ChevronDown } from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function MarketSelector() {
  const [selectedMarket, setSelectedMarket] = useState('All markets');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex h-9 items-center gap-2 rounded-md border border-white/20 px-3 text-sm text-white hover:bg-white/10">
        <Globe className="h-4 w-4" />
        {selectedMarket}
        <ChevronDown className="h-4 w-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setSelectedMarket('All markets')}>
          All markets
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
