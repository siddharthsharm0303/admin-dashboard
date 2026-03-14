import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { LayoutDashboard, Users, ShoppingBag, Settings, Trash2, Edit } from 'lucide-react';
import './App.css';

const revenueData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 5500 },
];

const initialUsers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Offline' },
  { id: 3, name: 'Charlie Davis', email: 'charlie@example.com', role: 'User', status: 'Active' },
];

const initialProducts = [
  { id: 101, name: 'Wireless Headphones', price: '$99.00', stock: 'In Stock' },
  { id: 102, name: 'Mechanical Keyboard', price: '$129.00', stock: 'Low Stock' },
];


const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/users', name: 'Users', icon: <Users size={20} /> },
    { path: '/products', name: 'Products', icon: <ShoppingBag size={20} /> },
    { path: '/settings', name: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="sidebar">
      <h2>AdminX</h2>
      <nav>
        {navItems.map((item) => (
          <Link 
            key={item.name} 
            to={item.path} 
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.icon} {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
};

const DashboardPage = () => (
  <div className="page">
    <h1>Dashboard Overview</h1>
    <div className="stats-grid">
      <div className="stat-card">
        <h3>Total Users</h3>
        <p>1,245</p>
      </div>
      <div className="stat-card">
        <h3>Total Sales</h3>
        <p>842</p>
      </div>
      <div className="stat-card">
        <h3>Revenue</h3>
        <p>$34,200</p>
      </div>
      <div className="stat-card">
        <h3>Growth</h3>
        <p>+12.5%</p>
      </div>
    </div>
    
    <div className="chart-container">
      <h3>Revenue Overview</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

const UsersPage = () => {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');

  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page">
      <h1>Manage Users</h1>
      <input 
        type="text" 
        placeholder="Search users..." 
        className="search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td><span className={`status ${user.status.toLowerCase()}`}>{user.status}</span></td>
                <td>
                  <button className="icon-btn delete" onClick={() => deleteUser(user.id)}>
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ProductsPage = () => (
  <div className="page">
    <h1>Products</h1>
    <div className="products-grid">
      {initialProducts.map(product => (
        <div className="product-card" key={product.id}>
          <h3>{product.name}</h3>
          <p className="price">{product.price}</p>
          <p className="stock">{product.stock}</p>
          <div className="product-actions">
            <button className="icon-btn edit"><Edit size={18} /> Edit</button>
            <button className="icon-btn delete"><Trash2 size={18} /> Delete</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SettingsPage = () => (
  <div className="page">
    <h1>Settings</h1>
    <div className="settings-card">
      <div className="form-group">
        <label>Profile Name</label>
        <input type="text" defaultValue="Admin User" />
      </div>
      <div className="form-group">
        <label>Change Password</label>
        <input type="password" placeholder="Enter new password" />
      </div>
      <div className="form-group toggle-group">
        <label>Enable Notifications</label>
        <input type="checkbox" defaultChecked />
      </div>
      <button className="save-btn">Save Changes</button>
    </div>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;