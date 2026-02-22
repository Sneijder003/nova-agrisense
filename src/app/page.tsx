"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  FaLeaf, FaMicrophone, FaCamera, FaCloudSun, FaWhatsapp, 
  FaTwitter, FaFacebook, FaLinkedin, FaMapMarkedAlt,
  FaChartLine, FaChartBar, FaChartPie, FaBell,
  FaTint, FaWind, FaTemperatureHigh, FaSun,
  FaSeedling, FaBug, FaDisease, FaWater,
  FaCalendarAlt, FaMapPin, FaUsers, FaAward,
  FaDownload, FaShare, FaPrint, FaStar
} from 'react-icons/fa';
import { 
  GiPotato, GiCorn, GiCoffeeBeans, GiBananaBunch, 
  GiWheat, GiSunflower, GiPlantSeed, GiHarvest,
  GiIrrigation, GiFertilizer, GiInsectJaws,
  GiFungalInfection, GiWaterDrop, GiSun
} from 'react-icons/gi';
import { 
  FiActivity, FiDroplet, FiSun, FiThermometer, 
  FiCloud, FiWind, FiMap, FiTrendingUp 
} from 'react-icons/fi';
import Chat from '@/components/Chat';

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCrop, setSelectedCrop] = useState('all');
  const [timeRange, setTimeRange] = useState('week');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState([
    { id: 1, text: "Coffee disease alert in Western Province", time: "5 min ago", type: "warning" },
    { id: 2, text: "Optimal planting time for maize in Eastern", time: "1 hour ago", type: "info" },
    { id: 3, text: "Rainfall forecast for next 3 days", time: "2 hours ago", type: "success" },
  ]);

  // Sample data for charts
  const yieldData = [
    { month: 'Jan', potatoes: 85, maize: 70, coffee: 60, beans: 75 },
    { month: 'Feb', potatoes: 88, maize: 72, coffee: 62, beans: 78 },
    { month: 'Mar', potatoes: 92, maize: 75, coffee: 65, beans: 82 },
    { month: 'Apr', potatoes: 95, maize: 80, coffee: 68, beans: 85 },
    { month: 'May', potatoes: 98, maize: 85, coffee: 72, beans: 88 },
    { month: 'Jun', potatoes: 100, maize: 88, coffee: 75, beans: 90 },
  ];

  const diseaseData = [
    { name: 'Blight', value: 35, color: '#ef4444' },
    { name: 'Rust', value: 25, color: '#f97316' },
    { name: 'Mildew', value: 20, color: '#eab308' },
    { name: 'Wilt', value: 15, color: '#3b82f6' },
    { name: 'Other', value: 5, color: '#6b7280' },
  ];

  const weatherData = [
    { day: 'Mon', temp: 24, humidity: 65, rainfall: 12 },
    { day: 'Tue', temp: 26, humidity: 62, rainfall: 8 },
    { day: 'Wed', temp: 25, humidity: 68, rainfall: 15 },
    { day: 'Thu', temp: 23, humidity: 70, rainfall: 20 },
    { day: 'Fri', temp: 27, humidity: 60, rainfall: 5 },
    { day: 'Sat', temp: 28, humidity: 58, rainfall: 2 },
    { day: 'Sun', temp: 26, humidity: 63, rainfall: 10 },
  ];

  const regions = [
    { name: "Northern Province", farms: 1250, area: "45,000 ha", yield: 85 },
    { name: "Southern Province", farms: 980, area: "32,000 ha", yield: 78 },
    { name: "Eastern Province", farms: 2100, area: "68,000 ha", yield: 82 },
    { name: "Western Province", farms: 1560, area: "51,000 ha", yield: 72 },
    { name: "Kigali City", farms: 450, area: "12,000 ha", yield: 90 },
  ];

  const crops = [
    { name: "Irish Potatoes", icon: <GiPotato />, color: "amber", area: "25,000 ha", yield: "8.5 t/ha", status: "good" },
    { name: "Maize", icon: <GiCorn />, color: "yellow", area: "42,000 ha", yield: "3.2 t/ha", status: "warning" },
    { name: "Coffee", icon: <GiCoffeeBeans />, color: "brown", area: "38,000 ha", yield: "1.8 t/ha", status: "critical" },
    { name: "Bananas", icon: <GiBananaBunch />, color: "green", area: "31,000 ha", yield: "12 t/ha", status: "good" },
    { name: "Beans", icon: <GiPlantSeed />, color: "lime", area: "29,000 ha", yield: "1.5 t/ha", status: "warning" },
    { name: "Tea", icon: <GiLeaf />, color: "emerald", area: "18,000 ha", yield: "2.1 t/ha", status: "good" },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'good': return 'bg-green-100 text-green-700 border-green-300';
      case 'warning': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'good': return '✅';
      case 'warning': return '⚠️';
      case 'critical': return '🚨';
      default: return '❓';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-2xl mr-2">🌾</span>
                <span className="font-bold text-xl text-gray-900">Nova AgriSense</span>
                <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">BETA</span>
              </div>
              <div className="hidden md:ml-6 md:flex md:space-x-8">
                <a href="#" className="border-green-500 text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">Dashboard</a>
                <a href="#" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">Analytics</a>
                <a href="#" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">Crops</a>
                <a href="#" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">Reports</a>
                <a href="#" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">Farmers</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-full hover:bg-gray-100 relative"
                >
                  <FaBell className="text-gray-600 text-xl" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50"
                    >
                      {notifications.map(n => (
                        <div key={n.id} className="px-4 py-3 hover:bg-gray-50 border-b last:border-0">
                          <div className="flex items-start gap-3">
                            <div className={`mt-1 ${
                              n.type === 'warning' ? 'text-yellow-500' : 
                              n.type === 'success' ? 'text-green-500' : 'text-blue-500'
                            }`}>
                              {n.type === 'warning' ? '⚠️' : n.type === 'success' ? '✅' : 'ℹ️'}
                            </div>
                            <div>
                              <p className="text-sm text-gray-800">{n.text}</p>
                              <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* User Menu */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">Rwanda Agriculture Board</div>
                  <div className="text-xs text-gray-500">Official Account</div>
                </div>
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  RAB
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Agricultural Intelligence Dashboard</h1>
          <p className="text-gray-600">Real-time monitoring and predictive analytics for Rwandan agriculture</p>
        </div>

        {/* Filters Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-4">
            <select 
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Regions</option>
              <option value="northern">Northern Province</option>
              <option value="southern">Southern Province</option>
              <option value="eastern">Eastern Province</option>
              <option value="western">Western Province</option>
              <option value="kigali">Kigali City</option>
            </select>
            
            <select 
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Crops</option>
              <option value="potatoes">Irish Potatoes</option>
              <option value="maize">Maize</option>
              <option value="coffee">Coffee</option>
              <option value="bananas">Bananas</option>
              <option value="beans">Beans</option>
            </select>
            
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="day">Last 24 Hours</option>
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="quarter">Last Quarter</option>
              <option value="year">Last Year</option>
            </select>
          </div>
          
          <div className="flex gap-2">
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <FaDownload className="text-gray-600" />
            </button>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <FaShare className="text-gray-600" />
            </button>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <FaPrint className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { icon: <FaLeaf className="text-3xl" />, label: "Active Farms", value: "6,340", change: "+12.3%", color: "green" },
            { icon: <FaSeedling className="text-3xl" />, label: "Total Cropland", value: "208,000 ha", change: "+5.7%", color: "blue" },
            { icon: <GiHarvest className="text-3xl" />, label: "Avg Yield", value: "4.8 t/ha", change: "+8.2%", color: "purple" },
            { icon: <FaUsers className="text-3xl" />, label: "Farmers Reached", value: "12,845", change: "+22.5%", color: "orange" },
          ].map((kpi, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-${kpi.color}-100 rounded-lg text-${kpi.color}-600`}>
                  {kpi.icon}
                </div>
                <span className="text-green-600 text-sm font-semibold bg-green-50 px-2 py-1 rounded">
                  {kpi.change}
                </span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{kpi.value}</div>
              <div className="text-sm text-gray-600">{kpi.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Crop Yield Trend */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Crop Yield Trends</h3>
              <FaChartLine className="text-green-600 text-xl" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yieldData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="potatoes" stroke="#f59e0b" strokeWidth={2} />
                <Line type="monotone" dataKey="maize" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="coffee" stroke="#8b5cf6" strokeWidth={2} />
                <Line type="monotone" dataKey="beans" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Disease Distribution */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Disease Distribution</h3>
              <FaBug className="text-red-600 text-xl" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={diseaseData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {diseaseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Second Row Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Weather Forecast */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Weather Forecast</h3>
              <FaCloudSun className="text-blue-600 text-xl" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weatherData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis yAxisId="left" orientation="left" stroke="#3b82f6" />
                <YAxis yAxisId="right" orientation="right" stroke="#10b981" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="temp" fill="#3b82f6" name="Temp (°C)" />
                <Bar yAxisId="right" dataKey="rainfall" fill="#10b981" name="Rainfall (mm)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Regional Performance */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Regional Performance</h3>
              <FaMapMarkedAlt className="text-purple-600 text-xl" />
            </div>
            <div className="space-y-4">
              {regions.map((region, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{region.name}</span>
                    <span className="text-sm text-gray-600">{region.yield}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`bg-${region.yield > 80 ? 'green' : region.yield > 70 ? 'yellow' : 'red'}-500 h-2 rounded-full`}
                      style={{ width: `${region.yield}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-gray-500">
                    <span>{region.farms} farms</span>
                    <span>{region.area}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Crop Health Table */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Crop Health Monitor</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm">Export</button>
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm">Details</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Crop</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Area</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Yield</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Health Index</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {crops.map((crop, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`text-2xl mr-3 text-${crop.color}-600`}>{crop.icon}</div>
                        <div className="text-sm font-medium text-gray-900">{crop.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{crop.area}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{crop.yield}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(crop.status)}`}>
                        {getStatusIcon(crop.status)} {crop.status.charAt(0).toUpperCase() + crop.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-${crop.status === 'good' ? 'green' : crop.status === 'warning' ? 'yellow' : 'red'}-500 h-2 rounded-full`}
                          style={{ width: crop.status === 'good' ? '85%' : crop.status === 'warning' ? '65%' : '45%' }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button className="text-green-600 hover:text-green-900 mr-3">View</button>
                      <button className="text-blue-600 hover:text-blue-900">Analyze</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Assistant and Chat */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* AI Insights Panel */}
          <div className="lg:col-span-1 bg-gradient-to-br from-green-600 to-green-800 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FaStar className="text-yellow-300" />
              AI-Powered Insights
            </h3>
            <div className="space-y-4">
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-2">
                  <GiFungalInfection className="text-2xl text-yellow-300" />
                  <span className="font-medium">Early Warning</span>
                </div>
                <p className="text-sm text-green-100">
                  Coffee leaf rust detected in Western Province. 127 farms at risk.
                </p>
              </div>
              
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-2">
                  <GiIrrigation className="text-2xl text-blue-300" />
                  <span className="font-medium">Irrigation Alert</span>
                </div>
                <p className="text-sm text-green-100">
                  Low soil moisture in Eastern Province. Optimal irrigation time: next 48h.
                </p>
              </div>
              
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-2">
                  <GiHarvest className="text-2xl text-green-300" />
                  <span className="font-medium">Harvest Forecast</span>
                </div>
                <p className="text-sm text-green-100">
                  Peak harvest predicted for potatoes: March 15-30, Northern Province.
                </p>
              </div>
              
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-2">
                  <FiTrendingUp className="text-2xl text-purple-300" />
                  <span className="font-medium">Yield Prediction</span>
                </div>
                <p className="text-sm text-green-100">
                  Maize yields expected to increase by 12% this season based on weather patterns.
                </p>
              </div>
            </div>
            
            <button className="w-full mt-4 bg-white text-green-700 rounded-lg px-4 py-2 font-medium hover:bg-green-50 transition">
              View All Insights
            </button>
          </div>

          {/* Chat Interface - Takes 2 columns */}
          <div className="lg:col-span-2">
            <Chat />
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 bg-green-600 text-white rounded-full p-4 shadow-2xl hover:bg-green-700 transition z-50"
      >
        <FaMicrophone className="text-2xl" />
      </motion.button>
    </div>
  );
}