import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { dashboardData } from '../../data/dashboardData';

type Month = (typeof dashboardData.monthlyLeads)[number]['month'];

interface LeadsChartProps {
  selectedMonth: Month;
}

export default function LeadsChart({ selectedMonth }: LeadsChartProps) {
  const data = dashboardData.monthlyLeads;

  return (
    <section className="dashboard-section leads-section">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">01 / ДИНАМИКА</span>
          <h2>Входящий поток растёт</h2>
          <p>Среднее количество новых обращений в день</p>
        </div>

        <div className="growth-badge">
          <span>+91,3%</span>
          <small>тёплые контакты за период</small>
        </div>
      </div>

      <div className="chart-selected-period">
        Выбранный период: <strong>{selectedMonth} 2026</strong>
      </div>

      <div className="leads-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 16, right: 12, left: -18, bottom: 4 }}
          >
            <CartesianGrid
              strokeDasharray="3 5"
              stroke="#e9ece8"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#858b84', fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#858b84', fontSize: 12 }}
              width={38}
            />

            <Tooltip
              contentStyle={{
                border: '1px solid #e8ebe6',
                borderRadius: '12px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
              }}
            />

            <Legend
              verticalAlign="top"
              align="center"
              iconType="circle"
              wrapperStyle={{
              fontSize: '11px',
              paddingBottom: '20px',
              width: '100%',
              left: 0,
              }}
            />

            <ReferenceLine
              x={selectedMonth}
              stroke="#8ebd55"
              strokeDasharray="4 4"
              strokeWidth={2}
            />

            <Line
              type="monotone"
              dataKey="contacts"
              name="Тёплые контакты"
              stroke="#a3d65c"
              strokeWidth={3}
              dot={{ r: 5, fill: '#a3d65c', strokeWidth: 0 }}
              activeDot={{ r: 7 }}
            />

            <Line
              type="monotone"
              dataKey="hotLeads"
              name="Горячие заявки"
              stroke="#343c35"
              strokeWidth={3}
              dot={{ r: 5, fill: '#343c35', strokeWidth: 0 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-insight">
        <span className="insight-mark">↗</span>
        <p>
          За три месяца ежедневный поток тёплых контактов вырос почти вдвое.
          При сохранении динамики нагрузка на команду продолжит увеличиваться.
        </p>
      </div>
    </section>
  );
}