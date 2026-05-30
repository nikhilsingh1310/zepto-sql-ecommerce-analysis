import React, { useState, useEffect } from 'react';
import { BarChart, Bar, PieChart, Pie, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Package, ShoppingCart, AlertCircle, DollarSign, Zap } from 'lucide-react';
import StatCard from './components/StatCard';
import ChartCard from './components/ChartCard';
import { mockData } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState(mockData);

  useEffect(() => {
    setData(mockData);
  }, []);

  const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b', '#fa709a', '#fee140'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <ShoppingCart className="w-10 h-10 text-purple-400" />
            <h1 className="text-4xl font-bold text-white">Zepto Analytics</h1>
          </div>
          <p className="text-purple-200">E-commerce Data Intelligence Dashboard</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {['overview', 'revenue', 'discounts', 'inventory'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-slate-700 text-purple-200 hover:bg-slate-600'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon={<Package className="w-6 h-6" />}
                title="Total Products"
                value="3,731"
                subtitle="Active SKUs"
                color="from-blue-500 to-blue-600"
              />
              <StatCard
                icon={<ShoppingCart className="w-6 h-6" />}
                title="In Stock"
                value="3,278"
                subtitle="87.9% availability"
                color="from-green-500 to-green-600"
              />
              <StatCard
                icon={<AlertCircle className="w-6 h-6" />}
                title="Out of Stock"
                value="453"
                subtitle="12.1% unavailable"
                color="from-red-500 to-red-600"
              />
              <StatCard
                icon={<DollarSign className="w-6 h-6" />}
                title="Total Revenue"
                value="₹2.28M"
                subtitle="Estimated value"
                color="from-yellow-500 to-yellow-600"
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Categories Distribution */}
              <ChartCard title="Products by Category" subtitle="Distribution across 14 categories">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data.categoryDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {data.categoryDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* Stock Status */}
              <ChartCard title="Stock Status" subtitle="In Stock vs Out of Stock">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data.stockStatus}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {data.stockStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )}

        {/* Revenue Tab */}
        {activeTab === 'revenue' && (
          <div className="space-y-8">
            <ChartCard title="Revenue by Category" subtitle="Estimated total revenue per category">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={data.revenueByCategory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="name" stroke="#999" angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#999" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="revenue" fill="#667eea" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Top 10 Revenue Generating Products" subtitle="Highest revenue contributors">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={data.topRevenueProducts} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis type="number" stroke="#999" />
                  <YAxis dataKey="name" type="category" stroke="#999" width={150} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="revenue" fill="#764ba2" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}

        {/* Discounts Tab */}
        {activeTab === 'discounts' && (
          <div className="space-y-8">
            <ChartCard title="Average Discount by Category" subtitle="Where discounts are highest">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={data.discountByCategory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="name" stroke="#999" angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#999" label={{ value: 'Discount %', angle: -90, position: 'insideLeft' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="discount" fill="#f093fb" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Top 10 Products with Highest Discounts" subtitle="Best deals for customers">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={data.topDiscountedProducts} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis type="number" stroke="#999" label={{ value: 'Discount %', position: 'insideBottomRight', offset: -5 }} />
                  <YAxis dataKey="name" type="category" stroke="#999" width={200} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="discount" fill="#43e97b" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <div className="space-y-8">
            <ChartCard title="Weight Distribution" subtitle="Products by weight category">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={data.weightDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {data.weightDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Total Inventory Weight by Category" subtitle="Warehouse and logistics planning">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={data.inventoryWeightByCategory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="name" stroke="#999" angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#999" label={{ value: 'Weight (grams)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="weight" fill="#4facfe" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-purple-300 text-sm">
          <p>Zepto E-commerce Analytics Dashboard | Data from PostgreSQL Database</p>
        </div>
      </div>
    </div>
  );
}
