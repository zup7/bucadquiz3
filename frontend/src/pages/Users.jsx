import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Users as UsersIcon, ShieldAlert } from 'lucide-react';
import { fetchUsers } from '../redux/slices/userSlice';
import Card from '../components/card';
import { Loader, Message, Container, PageHeader, EmptyState } from '../components/common';

const Users = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { users, loading, error } = useSelector((state) => state.users);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    dispatch(fetchUsers());
  }, [dispatch, isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Container className="users-page">
      <PageHeader 
        title="Users Management" 
        subtitle="View all registered users (Admin Only)"
      />

      {loading && <Loader size="large" text="Loading users..." />}
      
      {error && (
        <div className="access-denied">
          <ShieldAlert size={48} />
          <Message type="error" message={error} />
        </div>
      )}
      
      {!loading && !error && users.length === 0 && (
        <EmptyState 
          icon={UsersIcon}
          title="No Users Found"
          message="There are no registered users yet."
        />
      )}
      
      {!loading && !error && users.length > 0 && (
        <div className="users-grid">
          {users.map((user) => (
            <Card
              key={user.id}
              id={user.id}
              mode="user"
              first_name={user.first_name}
              last_name={user.last_name}
              email={user.email}
            />
          ))}
        </div>
      )}
    </Container>
  );
};

export default Users;
