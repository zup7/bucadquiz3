import React from 'react';
import { User, Mail, Star, Clock, DollarSign, Briefcase } from 'lucide-react';

// Card modes: 'service' or 'user'
const Card = ({
  // Common props
  id,
  mode = 'service',
  onClick,
  children,
  variant = 'default',
  
  // Service mode props
  service_name,
  description,
  sample_image,
  price,
  rating,
  name_of_the_expert,
  duration_of_service,
  
  // User mode props
  first_name,
  last_name,
  email,
  
  // Legacy props (for backward compatibility)
  title,
  image,
  expertName,
  duration,
}) => {
  // Normalize props for backward compatibility
  const serviceName = service_name || title;
  const serviceImage = sample_image || image;
  const expert = name_of_the_expert || expertName;
  const serviceDuration = duration_of_service || duration;

  // Render Service Card
  if (mode === 'service') {
    return (
      <div className={`card card-${variant} card-service`}>
        {serviceImage && (
          <div className="card-image-wrapper">
            <img src={serviceImage} alt={serviceName} className="card-image" />
          </div>
        )}
        
        <div className="card-content">
          {serviceName && <h3 className="card-title">{serviceName}</h3>}
          
          {expert && (
            <p className="card-expert">
              <Briefcase size={14} />
              <span>{expert}</span>
            </p>
          )}
          
          {description && (
            <p className="card-description">{description}</p>
          )}
          
          <div className="card-meta">
            {price !== undefined && price !== null && (
              <div className="card-price">
                <DollarSign size={14} />
                <span className="price-value">${parseFloat(price).toFixed(2)}</span>
              </div>
            )}
            
            {rating !== undefined && rating !== null && (
              <div className="card-rating">
                <Star size={14} fill="#f39c12" color="#f39c12" />
                <span className="rating-value">{rating}</span>
              </div>
            )}
          </div>
          
          {serviceDuration && (
            <p className="card-duration">
              <Clock size={14} />
              <span>{serviceDuration}</span>
            </p>
          )}
          
          {children && <div className="card-children">{children}</div>}
        </div>
        
        {onClick && (
          <button className="card-button" onClick={() => onClick(id)}>
            View Details
          </button>
        )}
      </div>
    );
  }

  // Render User Card
  if (mode === 'user') {
    const fullName = `${first_name || ''} ${last_name || ''}`.trim();
    const initials = `${(first_name || '')[0] || ''}${(last_name || '')[0] || ''}`.toUpperCase();
    
    return (
      <div className={`card card-${variant} card-user`}>
        <div className="card-user-avatar">
          <div className="avatar-placeholder">
            {initials || <User size={24} />}
          </div>
        </div>
        
        <div className="card-content">
          {fullName && <h3 className="card-title">{fullName}</h3>}
          
          {email && (
            <p className="card-email">
              <Mail size={14} />
              <span>{email}</span>
            </p>
          )}
          
          {children && <div className="card-children">{children}</div>}
        </div>
        
        {onClick && (
          <button className="card-button" onClick={() => onClick(id)}>
            View Profile
          </button>
        )}
      </div>
    );
  }

  return null;
};

export default Card;
