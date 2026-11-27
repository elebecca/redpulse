'use client';

import { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';

import type { PlayerTrendPoint } from '@/types/players';

interface PlayerTrendChartProps {
  data: PlayerTrendPoint[];
}

export function PlayerTrendChart({ data }: PlayerTrendChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const [metric, setMetric] = useState('activePlayers');
  const [trendData, setTrendData] = useState<PlayerTrendPoint[]>(data);
  useEffect(() => {
    if (!chartRef.current) {
      return;
    }

    const chart = echarts.init(chartRef.current);

    chart.setOption({
      tooltip: {
        trigger: 'axis',
      },
      xAxis: {
        type: 'category',
        data: trendData.map((item) => item.date),
        axisLabel: {
          color: '#64748b',
        },
        axisLine: {
          lineStyle: {
            color: '#334155',
          },
        },
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          color: '#64748b',
        },
        splitLine: {
          lineStyle: {
            color: '#1e293b',
          },
        },
      },
      series: [
        {
          type: 'line',
          smooth: true,
          data: trendData.map((item) => item.value),
        },
      ],
    });

    return () => {
      chart.dispose();
    };
  }, [trendData]);
  useEffect(() => {
    async function loadTrend() {
      const response = await fetch(`/api/players/trend?metric=${metric}`);

      if (!response.ok) {
        return;
      }

      const result: PlayerTrendPoint[] = await response.json();
      setTrendData(result);
    }

    loadTrend();
  }, [metric]);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Player Trend</h2>
          <p className="text-sm text-slate-400">Daily player metric trend</p>
        </div>

        <select
          value={metric}
          onChange={(event) => setMetric(event.target.value)}
          className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
        >
          <option value="activePlayers">Active Players</option>
          <option value="registrations">Registrations</option>
          <option value="firstTimeDepositors">First-Time Depositors</option>
        </select>
      </div>

      <div ref={chartRef} className="h-[420px] w-full" />
    </div>
  );
}
