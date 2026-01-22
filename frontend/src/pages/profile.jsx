import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { User, Mail, LogOut, Edit } from 'lucide-react';
import { fetchUserProfile, logout } from '../redux/slices/authSlice';
import { Loader, Message, Container, PageHeader } from '../components/common';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { user, loading, error, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    dispatch(fetchUserProfile());
  }, [dispatch, isAuthenticated, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <Container>
        <Loader size="large" text="Loading profile..." />
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Message type="error" message={error} />
      </Container>
    );
  }

  return (
    <Container className="profile-page">
      <PageHeader 
        title="My Profile" 
        subtitle="Manage your account information"
      />

      <div className="profile-card">
        <div className="profile-avatar">
          <div className="avatar-large">
            {user ? (
              `${(user.first_name || '')[0] || ''}${(user.last_name || '')[0] || ''}`.toUpperCase() || <User size={40} />
            ) : (
              <User size={40} />
            )}
          </div>
        </div>
        
        <div className="profile-info">
          {user && (
            <>
              <div className="info-group">
                <User size={18} />
                <div className="info-content">
                  <label>Full Name</label>
                  <span>{`${user.first_name || ''} ${user.last_name || ''}`.trim() || 'N/A'}</span>
                </div>
              </div>
              
              <div className="info-group">
                <Mail size={18} />
                <div className="info-content">
                  <label>Email</label>
                  <span>{user.email || 'N/A'}</span>
                </div>
              </div>
            </>
          )}
        </div>
        
        <div className="profile-actions">
          <button className="btn btn-secondary">
            <Edit size={18} /> Edit Profile
          </button>
          <button className="btn btn-danger" onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>
    </Container>
  );
};

export default Profile;
