import { 
  DollarSign, 
  Users, 
  Package, 
  MessageSquare, 
  AlertTriangle, 
  BarChart2,
  PieChart as PieChartIcon
} from 'lucide-react';
import BentoCard from '../../components/admin/bento/BentoCard';
import SalesChart from '../../components/admin/bento/SalesChart';
import RevenueSources from '../../components/admin/bento/RevenueSources';
import GrowthMetrics from '../../components/admin/bento/GrowthMetrics';
import TopProductsList from '../../components/admin/bento/TopProductsList';

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your business.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Sales This Month */}
        <BentoCard
          title="Sales (This Month)"
          value="$45,231.89"
          change="+20.1% from last month"
          trend="up"
          icon={<DollarSign />}
          className="lg:col-span-2"
        >
          <SalesChart />
        </BentoCard>

        {/* Revenue Sources */}
        <BentoCard
          title="Revenue Sources"
          value="$45,231.89"
          change="+12.5% from last month"
          trend="up"
          icon={<PieChartIcon />}
          className="lg:col-span-2 lg:row-span-2"
        >
          <div className="w-full h-[400px] -mt-6">
            <RevenueSources />
          </div>
        </BentoCard>

        {/* Growth Metrics */}
        <BentoCard
          title="Monthly Growth"
          value="+12.5%"
          change="vs previous period"
          trend="up"
          icon={<BarChart2 />}
          className="lg:col-span-2"
        >
          <GrowthMetrics />
        </BentoCard>

        {/* New Customers */}
        <BentoCard
          title="New Customers"
          value="156"
          change="+12.5% from last month"
          trend="up"
          icon={<Users />}
        />

        {/* Total Products */}
        <BentoCard
          title="Total Products"
          value="324"
          change="+12 new this month"
          trend="up"
          icon={<Package />}
        />

        {/* Top Products */}
        <BentoCard
          title="Top Products"
          value="4 items"
          icon={<Package />}
          className="lg:col-span-2"
        >
          <TopProductsList />
        </BentoCard>

        {/* Contact Requests */}
        <BentoCard
          title="Contact Requests"
          value="89"
          change="+8.2% from last week"
          trend="up"
          icon={<MessageSquare />}
        />

        {/* Inventory Alerts */}
        <BentoCard
          title="Inventory Alerts"
          value="7"
          change="3 critically low"
          trend="down"
          icon={<AlertTriangle />}
        />

        {/* Customer Satisfaction */}
        <BentoCard
          title="Customer Rating"
          value="4.8/5.0"
          change="Based on 156 reviews"
          trend="up"
          icon={<MessageSquare />}
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Recent Sales</h3>
          <div className="space-y-3">
            {[
              { customer: 'John Doe', product: 'Dell PowerEdge R740', amount: '$1,999', time: '2 hours ago' },
              { customer: 'Tech Solutions Inc', product: 'Dedicated Hosting', amount: '$299/mo', time: '4 hours ago' },
              { customer: 'Digital Agency', product: 'HP ProLiant DL380', amount: '$2,499', time: '6 hours ago' },
            ].map((sale, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-card rounded-lg border">
                <div>
                  <p className="font-medium">{sale.customer}</p>
                  <p className="text-sm text-muted-foreground">{sale.product}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{sale.amount}</p>
                  <p className="text-xs text-muted-foreground">{sale.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Recent Contact Requests</h3>
          <div className="space-y-3">
            {[
              { name: 'Sarah Johnson', type: 'Sales Inquiry', product: '3x Server Setup', time: '1 hour ago' },
              { name: 'Mike Chen', type: 'Support', product: 'Hosting Migration', time: '3 hours ago' },
              { name: 'Enterprise Corp', type: 'Sales Inquiry', product: 'Bulk Server Order', time: '5 hours ago' },
            ].map((contact, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-card rounded-lg border">
                <div>
                  <p className="font-medium">{contact.name}</p>
                  <p className="text-sm text-muted-foreground">{contact.product}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{contact.type}</p>
                  <p className="text-xs text-muted-foreground">{contact.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}