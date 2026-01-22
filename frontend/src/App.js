import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';

// Components
import Navbar from './components/navbar';
import Footer from './components/footer';

// Pages
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';
import Users from './pages/Users';
import Profile from './pages/profile';
import Login from './pages/Login';

// Styles
import './index.css';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Home />} />
              <Route path="/service/:id" element={<ServiceDetail />} />
              <Route path="/users" element={<Users />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </Provider>
  );
}

export default App;
