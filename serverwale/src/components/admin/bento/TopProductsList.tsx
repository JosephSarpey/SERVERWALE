import React from 'react';
import { Badge } from '../../ui/badge';

const topProducts = [
  { name: 'Dell PowerEdge R740', sales: 45, revenue: '$89,200' },
  { name: 'HP ProLiant DL380', sales: 38, revenue: '$76,400' },
  { name: 'Dedicated Hosting Plan', sales: 32, revenue: '$64,800' },
  { name: 'Network Switch 48-Port', sales: 28, revenue: '$42,000' },
];

export default function TopProductsList() {
  return (
    <div className="space-y-3 mt-4">
      {topProducts.map((product, index) => (
        <div key={product.name} className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">
              {index + 1}
            </div>
            <div>
              <p className="text-sm font-medium truncate max-w-[180px]">{product.name}</p>
              <p className="text-xs text-muted-foreground">{product.sales} sales</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs">
            {product.revenue}
          </Badge>
        </div>
      ))}
    </div>
  );
}