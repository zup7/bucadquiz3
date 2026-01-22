import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Layers } from 'lucide-react';
import { fetchServices } from '../redux/slices/serviceSlice';
import Card from '../components/card';
import { Loader, Message, Container, PageHeader, EmptyState } from '../components/common';

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { services, loading, error } = useSelector((state) => state.services);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  const handleViewDetails = (serviceId) => {
    navigate(`/service/${serviceId}`);
  };

  return (
    <Container className="home-page">
      <PageHeader 
        title="Our Services" 
        subtitle="Browse our professional field services"
      />

      {loading && <Loader size="large" text="Loading services..." />}
      
      {error && <Message type="error" message={error} />}
      
      {!loading && !error && services.length === 0 && (
        <EmptyState 
          icon={Layers}
          title="No Services Available"
          message="Check back later for available services."
        />
      )}
      
      {!loading && !error && services.length > 0 && (
        <div className="services-grid">
          {services.map((service) => (
            <Card
              key={service.id}
              id={service.id}
              mode="service"
              service_name={service.service_name}
              description={service.description}
              sample_image={service.sample_image}
              price={service.price}
              rating={service.rating}
              name_of_the_expert={service.name_of_the_expert}
              duration_of_service={service.duration_of_service}
              onClick={handleViewDetails}
            />
          ))}
        </div>
      )}
    </Container>
  );
};

export default Home;
