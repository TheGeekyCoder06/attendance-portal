import './App.css'
import React, { useState, useEffect } from 'react';
// Assuming lucide-react is available for icons
// Since external packages can't be imported, these will be defined as inline SVGs for runnability.

// --- Icon Definitions (Replacing lucide-react imports for a single-file environment) ---
const DashboardIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
);
const UsersIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);
const AnalyticsIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 17.5l-2.7-2.7m0 0l-4.2 4.2m4.2-4.2l-2.8-2.8m2.8 2.8l2.7 2.7zM3 3v18h18"/></svg>
);
const SettingsIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 1.55L9 8.24l-3.23.47a2 2 0 0 0-1.28 2.82l2.36 4.72-1.18 5.43a2 2 0 0 0 2.84 2.1l4.8-1.55l4.8 1.55a2 2 0 0 0 2.84-2.1l-1.18-5.43 2.36-4.72a2 2 0 0 0-1.28-2.82L15 8.24l-.78-4.69A2 2 0 0 0 12.22 2z"/><circle cx="12" cy="12" r="3"/></svg>
);
const BellIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.38 21a1.94 1.94 0 0 0 3.24 0"/></svg>
);
// --- End Icon Definitions ---

// --- Mock Data ---
const MOCK_STATS = [
  { id: 1, title: "Active Sessions", value: "8 / 12", change: "+1 Today", color: "bg-indigo-500", icon: DashboardIcon },
  { id: 2, title: "Total Students", value: "1,245", change: "2% Growth", color: "bg-green-500", icon: UsersIcon },
  { id: 3, title: "Average Attendance", value: "89.5%", change: "0.5% Drop", color: "bg-yellow-500", icon: AnalyticsIcon },
  { id: 4, title: "Pending Leaves", value: "14", change: "Urgent Review", color: "bg-red-500", icon: SettingsIcon },
];

const ATTENDANCE_MOCK_DATA = [
    { name: 'Mon', Present: 80, Absent: 20 },
    { name: 'Tue', Present: 85, Absent: 15 },
    { name: 'Wed', Present: 92, Absent: 8 },
    { name: 'Thu', Present: 78, Absent: 22 },
    { name: 'Fri', Present: 95, Absent: 5 },
];

const USER_MOCK_DATA = [
    { id: 1, name: 'John Doe', role: 'Faculty', status: 'Active' },
    { id: 2, name: 'Jane Smith', role: 'Student', status: 'Active' },
    { id: 3, name: 'Admin User', role: 'Admin', status: 'Active' },
    { id: 4, name: 'Bob Johnson', role: 'Student', status: 'Inactive' },
];
// --- End Mock Data ---


// --- Components ---

const StatCard = ({ title, value, change, color, icon: Icon }) => (
  <div className="p-6 rounded-xl shadow-lg bg-white transition duration-300 hover:shadow-xl transform hover:-translate-y-0.5">
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      {/* FIX: Changed template literal to string concatenation to resolve potential JSX parsing error */}
      <div className={'p-2 rounded-full text-white ' + color}>
        <Icon className="w-5 h-5" />
      </div>
    </div>
    <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
    <p className="mt-2 text-xs font-semibold text-gray-500">
      {change}
    </p>
  </div>
);

// Mock Bar Chart component using Tailwind/divs
const MockBarChart = ({ data, title }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg h-80">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <div className="flex justify-around items-end h-4/5 space-x-2">
            {data.map((item, index) => (
                <div key={index} className="flex flex-col items-center h-full w-1/5">
                    {/* Bar container */}
                    <div className="relative w-full h-full flex flex-col justify-end">
                        <div
                            className="w-full bg-blue-500 rounded-t-lg transition-all duration-500 ease-out"
                            style={{ height: item.Present + '%' }}
                            title={`Present: ${item.Present}%`}
                        ></div>
                        <div
                            className="w-full bg-red-400 rounded-b-lg transition-all duration-500 ease-out"
                            style={{ height: item.Absent + '%' }}
                            title={`Absent: ${item.Absent}%`}
                        ></div>
                    </div>
                    {/* Label */}
                    <span className="text-xs mt-1 text-gray-600 font-medium">{item.name}</span>
                </div>
            ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">Mock Data Visualization (replace with Recharts/D3)</p>
    </div>
);

// Mock Data Table component
const DataTable = ({ data, title }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3"></th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {data.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }`}>
                                    {user.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <a href="#" className="text-indigo-600 hover:text-indigo-900">View</a>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);


const Sidebar = ({ currentView, setView, isMobileOpen, setMobileOpen }) => {
  const navItems = [
    { name: 'Dashboard', icon: DashboardIcon, view: 'dashboard' },
    { name: 'User Management', icon: UsersIcon, view: 'users' },
    { name: 'System Analytics', icon: AnalyticsIcon, view: 'analytics' },
    { name: 'System Config', icon: SettingsIcon, view: 'settings' },
  ];

  const NavItem = ({ item }) => {
    const isActive = currentView === item.view;
    return (
      <button
        onClick={() => { setView(item.view); setMobileOpen(false); }}
        className={`flex items-center w-full p-3 rounded-xl transition duration-150 ${
          isActive
            ? 'bg-indigo-600 text-white shadow-md'
            : 'text-indigo-200 hover:bg-indigo-700 hover:text-white'
        }`}
      >
        <item.icon className="w-5 h-5 mr-3" />
        <span className="font-semibold">{item.name}</span>
      </button>
    );
  };

  return (
    <>
    {/* Overlay for mobile */}
    {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden" 
          onClick={() => setMobileOpen(false)}
        ></div>
    )}
    
    <nav 
      className={`fixed inset-y-0 left-0 transform ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out w-64 bg-indigo-800 p-6 space-y-6 z-30 flex flex-col`}
    >
      <div className="flex items-center justify-center p-4">
        <span className="text-2xl font-extrabold text-white tracking-wider">
          EduTrack Pro
        </span>
      </div>
      <div className="space-y-2">
        {navItems.map((item) => (
          <NavItem key={item.view} item={item} />
        ))}
      </div>
      <div className="mt-auto pt-4 border-t border-indigo-700">
        <p className="text-sm text-indigo-300">Admin Role</p>
        <div className="flex items-center mt-2 p-2 rounded-xl text-white bg-indigo-700 hover:bg-indigo-600 transition">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mr-3 text-indigo-800 font-bold text-sm">A</div>
            <span className="text-sm">Admin User</span>
        </div>
      </div>
    </nav>
    </>
  );
};

const Header = ({ currentView, setMobileOpen }) => {
    const viewTitleMap = {
        dashboard: 'Admin Dashboard',
        users: 'User Management',
        analytics: 'System Analytics',
        settings: 'System Configuration',
    };

    return (
        <header className="sticky top-0 bg-white shadow-md p-4 flex items-center justify-between z-10">
            <div className="flex items-center">
                {/* Mobile Menu Button */}
                <button 
                  className="p-2 text-gray-600 rounded-lg md:hidden hover:bg-gray-100 mr-4"
                  onClick={() => setMobileOpen(true)}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                    </svg>
                </button>
                <h1 className="text-2xl font-semibold text-gray-800">
                    {viewTitleMap[currentView] || 'EduTrack Pro'}
                </h1>
            </div>
            
            <div className="flex items-center space-x-4">
                <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition">
                    <BellIcon className="w-6 h-6" />
                </button>
                <div className="flex items-center cursor-pointer p-2 rounded-xl hover:bg-gray-100 transition">
                    <span className="mr-3 text-sm font-medium text-gray-700 hidden sm:inline">Admin User</span>
                    <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">A</div>
                </div>
            </div>
        </header>
    );
};

const AdminDashboardPage = () => (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
        {/* Stat Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_STATS.map(stat => (
                <StatCard key={stat.id} {...stat} />
            ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MockBarChart 
                title="Weekly Attendance Overview (Average)" 
                data={ATTENDANCE_MOCK_DATA}
            />
            <div className="bg-white p-6 rounded-xl shadow-lg h-80 flex items-center justify-center flex-col space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">Student Performance Radar</h3>
                {/* Mock Radar Chart Area */}
                <div className="w-48 h-48 rounded-full border-4 border-dashed border-red-300 flex items-center justify-center text-red-500 text-sm font-medium">
                    <p className="text-center">Chart Placeholder</p>
                </div>
                <p className="text-sm text-gray-500">Visualization of student engagement and grades.</p>
            </div>
        </div>

        {/* Data Table Section */}
        <DataTable title="Recent User Activity" data={USER_MOCK_DATA} />

    </div>
);

// Mock Pages for Navigation
const UserManagementPage = () => (
    <div className="p-8">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">User Management</h2>
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-xl shadow-lg">
            <p className="text-yellow-700">This page would contain the UserManagement.js component with filtering, sorting, and CRUD operations for user accounts (Admins, Faculty, Students).</p>
        </div>
        <DataTable title="All Registered Users" data={USER_MOCK_DATA} />
    </div>
);

const SystemAnalyticsPage = () => (
    <div className="p-8">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">System Analytics</h2>
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl shadow-lg">
            <p className="text-blue-700">This page would show detailed charts, trend lines, and predictive analytics for attendance and resource utilization, connecting to the analyticsController.js endpoint.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <StatCard title="Overall Attendance" value="90.1%" change="Target Met" color="bg-green-600" icon={AnalyticsIcon} />
            <StatCard title="Facial Recognition Accuracy" value="99.8%" change="High Reliability" color="bg-indigo-600" icon={DashboardIcon} />
            <StatCard title="System Uptime" value="99.99%" change="Optimal" color="bg-teal-600" icon={SettingsIcon} />
        </div>
    </div>
);

const SystemConfigPage = () => (
    <div className="p-8">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">System Configuration</h2>
        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-xl shadow-lg">
            <p className="text-red-700">This page is for configuring core system settings like API keys, Beacon IDs, and facial recognition thresholds, referencing SystemConfig.js.</p>
        </div>
        <div className="mt-6 p-6 bg-white rounded-xl shadow-lg space-y-4">
            <h3 className="text-xl font-semibold">Security Settings</h3>
            <div className="flex items-center justify-between border-b pb-2">
                <p className="text-gray-600">Enable 2FA for Faculty</p>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
            </div>
            <div className="flex items-center justify-between">
                <p className="text-gray-600">Beacon Timeout (minutes)</p>
                <input type="number" defaultValue="5" className="w-20 p-2 border border-gray-300 rounded-lg" />
            </div>
        </div>
    </div>
);


// --- Main App Component ---

const App = () => {
    // State for simple single-page navigation
    const [currentView, setCurrentView] = useState('dashboard');
    // State for mobile sidebar visibility
    const [isMobileOpen, setMobileOpen] = useState(false);

    // Conditional rendering based on currentView
    const renderContent = () => {
        switch (currentView) {
            case 'dashboard':
                return <AdminDashboardPage />;
            case 'users':
                return <UserManagementPage />;
            case 'analytics':
                return <SystemAnalyticsPage />;
            case 'settings':
                return <SystemConfigPage />;
            default:
                return <AdminDashboardPage />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans antialiased flex">
            {/* Sidebar */}
            <Sidebar 
                currentView={currentView} 
                setView={setCurrentView} 
                isMobileOpen={isMobileOpen}
                setMobileOpen={setMobileOpen}
            />
            
            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-y-auto">
                {/* Header */}
                <Header currentView={currentView} setMobileOpen={setMobileOpen} />
                
                {/* Page Content (Responsive Padding) */}
                <main className="flex-1 pb-12">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default App;