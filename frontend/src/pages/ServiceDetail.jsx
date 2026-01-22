import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Clock, DollarSign, Star, Briefcase, Image } from 'lucide-react';
import { fetchServiceById, clearService } from '../redux/slices/serviceSlice';
import { Loader, Message, Container, PageHeader } from '../components/common';

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { service, loading, error } = useSelector((state) => state.services);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    dispatch(fetchServiceById(id));
    
    return () => {
      dispatch(clearService());
    };
  }, [dispatch, id, isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <Container>
        <Loader size="large" text="Loading service details..." />
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Message type="error" message={error} />
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Go Back
        </button>
      </Container>
    );
  }

  if (!service) {
    return (
      <Container>
        <Message type="info" message="Service not found" />
      </Container>
    );
  }

  return (
    <Container className="service-detail-page">
      <button className="btn btn-back" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back to Services
      </button>
      
      <div className="service-detail">
        <div className="service-detail-image">
          {service.sample_image ? (
            <img src={service.sample_image} alt={service.service_name} />
          ) : (
            <div className="image-placeholder">
              <Image size={64} />
              <span>No Image Available</span>
            </div>
          )}
        </div>
        
        <div className="service-detail-content">
          <PageHeader 
            title={service.service_name} 
            subtitle={`by ${service.name_of_the_expert}`}
          />
          
          <div className="service-detail-meta">
            <div className="meta-item">
              <DollarSign size={20} />
              <span className="meta-label">Price</span>
              <span className="meta-value price">${parseFloat(service.price).toFixed(2)}</span>
            </div>
            
            <div className="meta-item">
              <Star size={20} fill="#f39c12" color="#f39c12" />
              <span className="meta-label">Rating</span>
              <span className="meta-value">{service.rating}</span>
            </div>
            
            <div className="meta-item">
              <Clock size={20} />
              <span className="meta-label">Duration</span>
              <span className="meta-value">{service.duration_of_service}</span>
            </div>
            
            <div className="meta-item">
              <Briefcase size={20} />
              <span className="meta-label">Expert</span>
              <span className="meta-value">{service.name_of_the_expert}</span>
            </div>
          </div>
          
          <div className="service-detail-description">
            <h3>Description</h3>
            <p>{service.description}</p>
          </div>
          
          <div className="service-detail-actions">
            <button className="btn btn-primary btn-large">
              Book This Service
            </button>
            <button className="btn btn-secondary btn-large">
              Contact Expert
            </button>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ServiceDetail;
