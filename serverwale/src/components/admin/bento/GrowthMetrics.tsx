import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Jan', growth: 10.2 },
  { name: 'Feb', growth: 8.5 },
  { name: 'Mar', growth: 12.1 },
  { name: 'Apr', growth: 9.3 },
  { name: 'May', growth: 15.2 },
  { name: 'Jun', growth: 11.7 },
];

export default function GrowthMetrics() {
  return (
    <div className="w-full h-[250px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            left: 0,
            bottom: 5,
          }}
          barSize={30}
        >
          <defs>
            <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8884d8" stopOpacity={0.2}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
          <XAxis 
            dataKey="name" 
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip 
            formatter={(value: number) => [`${value}%`, 'Growth']}
            contentStyle={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              border: '1px solid #e5e7eb',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              padding: '0.5rem',
              fontSize: '0.875rem',
            }}
            labelStyle={{ color: '#374151', fontWeight: 500 }}
          />
          <Bar 
            dataKey="growth" 
            fill="url(#colorBar)"
            radius={[4, 4, 0, 0]}
            animationBegin={200}
            animationDuration={1500}
            animationEasing="ease-out"
            isAnimationActive={true}
          >
            {data.map((_, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill="url(#colorBar)"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
