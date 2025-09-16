import React, { useState, useEffect } from 'react';
import { Search, Phone, MapPin, ArrowLeft, Plus, Store, Car, Wrench, ShoppingBag, Home, Utensils, Heart, Briefcase, Scissors } from 'lucide-react';

const OddanchatramDirectory = () => {
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredServices, setFilteredServices] = useState([]);

  // Sample data with elegant categorization
  const categories = [
    {
      id: 'stores',
      name: 'Retail & Shopping',
      icon: <Store size={48} />,
      description: 'Premium stores, boutiques, and shopping destinations',
      count: 15,
    },
    {
      id: 'ac-repair',
      name: 'Climate Services',
      icon: <Wrench size={48} />,
      description: 'Professional AC repair and maintenance services',
      count: 8,
    },
    {
      id: 'auto-drivers',
      name: 'Transportation',
      icon: <Car size={48} />,
      description: 'Reliable auto drivers and transport services',
      count: 12,
    },
    {
      id: 'restaurants',
      name: 'Dining & Cuisine',
      icon: <Utensils size={48} />,
      description: 'Fine dining and local culinary experiences',
      count: 10,
    },
    {
      id: 'healthcare',
      name: 'Healthcare Services',
      icon: <Heart size={48} />,
      description: 'Medical professionals and wellness centers',
      count: 7,
    },
    {
      id: 'services',
      name: 'Professional Services',
      icon: <Briefcase size={48} />,
      description: 'Expert technicians and service professionals',
      count: 20,
    }
  ];

  const services = {
    'stores': [
      { id: 1, name: 'Raja General Store', contact: '+91 9876543210', address: 'Main Road, Oddanchatram', type: 'General Store', rating: '4.5' },
      { id: 2, name: 'Modern Electronics', contact: '+91 9876543211', address: 'Bus Stand Road, Oddanchatram', type: 'Electronics', rating: '4.7' },
      { id: 3, name: 'Fashion Point', contact: '+91 9876543212', address: 'Market Street, Oddanchatram', type: 'Clothing', rating: '4.3' }
    ],
    'ac-repair': [
      { id: 4, name: 'Cool Care AC Service', contact: '+91 9876543213', address: 'Anna Nagar, Oddanchatram', type: 'AC Repair', rating: '4.8' },
      { id: 5, name: 'Expert AC Solutions', contact: '+91 9876543214', address: 'Gandhi Road, Oddanchatram', type: 'AC Repair', rating: '4.6' }
    ],
    'auto-drivers': [
      { id: 6, name: 'Murugan Auto', contact: '+91 9876543215', address: 'Bus Stand, Oddanchatram', type: 'Auto Driver', rating: '4.4' },
      { id: 7, name: 'Selvam Auto Service', contact: '+91 9876543216', address: 'Railway Station, Oddanchatram', type: 'Auto Driver', rating: '4.5' },
      { id: 8, name: 'Kumar Auto', contact: '+91 9876543217', address: 'Main Road, Oddanchatram', type: 'Auto Driver', rating: '4.2' }
    ],
    'restaurants': [
      { id: 9, name: 'Saravana Bhavan', contact: '+91 9876543218', address: 'Main Road, Oddanchatram', type: 'Restaurant', rating: '4.6' },
      { id: 10, name: 'Hotel Tamil Nadu', contact: '+91 9876543219', address: 'Bus Stand Road, Oddanchatram', type: 'Restaurant', rating: '4.4' }
    ],
    'healthcare': [
      { id: 11, name: 'Dr. Rajesh Clinic', contact: '+91 9876543220', address: 'Hospital Road, Oddanchatram', type: 'Doctor', rating: '4.9' },
      { id: 12, name: 'Apollo Pharmacy', contact: '+91 9876543221', address: 'Main Road, Oddanchatram', type: 'Pharmacy', rating: '4.7' }
    ],
    'services': [
      { id: 13, name: 'Ravi Plumbing Works', contact: '+91 9876543222', address: 'Anna Nagar, Oddanchatram', type: 'Plumber', rating: '4.5' },
      { id: 14, name: 'Lakshmi Beauty Parlor', contact: '+91 9876543223', address: 'Market Street, Oddanchatram', type: 'Beauty Parlor', rating: '4.8' },
      { id: 15, name: 'Krishna Electricals', contact: '+91 9876543224', address: 'Gandhi Road, Oddanchatram', type: 'Electrician', rating: '4.6' }
    ]
  };

  useEffect(() => {
    if (searchTerm) {
      const allServices = Object.values(services).flat();
      const filtered = allServices.filter(service =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredServices(filtered);
    } else {
      setFilteredServices([]);
    }
  }, [searchTerm]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setCurrentView('category');
    setSearchTerm('');
  };

  const handleCall = (phoneNumber) => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const handleSearch = () => {
    if (searchTerm) {
      setCurrentView('search');
    }
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedCategory(null);
    setSearchTerm('');
  };

  const SearchResults = () => (
    <div style={styles.contentContainer}>
      <button onClick={handleBackToHome} style={styles.backButton}>
        <ArrowLeft size={18} />
        Back to Home
      </button>
      <h2 style={styles.sectionTitle}>
        Search Results for "{searchTerm}" ({filteredServices.length} found)
      </h2>
      <div style={styles.servicesGrid}>
        {filteredServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
      {filteredServices.length === 0 && (
        <div style={styles.emptyState}>
          <div style={styles.emptyStateIcon}>🔍</div>
          <p style={styles.emptyStateText}>No services found matching your search.</p>
        </div>
      )}
    </div>
  );

  const ServiceCard = ({ service }) => (
    <div style={styles.serviceCard}>
      <div style={styles.serviceHeader}>
        <h3 style={styles.serviceName}>{service.name}</h3>
        <div style={styles.serviceInfo}>
          <span style={styles.serviceType}>{service.type}</span>
          {service.rating && <span style={styles.rating}>★ {service.rating}</span>}
        </div>
      </div>
      
      <div style={styles.serviceDetails}>
        <div style={styles.contactInfo}>
          <Phone size={16} />
          <span>{service.contact}</span>
        </div>
        <div style={styles.contactInfo}>
          <MapPin size={16} />
          <span>{service.address}</span>
        </div>
      </div>
      
      <button onClick={() => handleCall(service.contact)} style={styles.callButton}>
        <Phone size={18} />
        Call Now
      </button>
    </div>
  );

  const CategoryView = () => (
    <div style={styles.contentContainer}>
      <button onClick={handleBackToHome} style={styles.backButton}>
        <ArrowLeft size={18} />
        Back to Categories
      </button>
      
      <div style={styles.categoryHeader}>
        <div style={styles.categoryIconLarge}>
          {selectedCategory.icon}
        </div>
        <div>
          <h2 style={styles.categoryTitle}>{selectedCategory.name}</h2>
          <p style={styles.categoryDescription}>{selectedCategory.description}</p>
        </div>
      </div>
      
      <div style={styles.servicesGrid}>
        {services[selectedCategory.id]?.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );

  const HomeView = () => (
    <>
      <div style={styles.header}>
        <h1 style={styles.mainTitle}>MUKAVI</h1>
        <h2 style={styles.subtitle}>Oddanchatram Directory</h2>
        <p style={styles.tagline}>Your premium local business directory</p>
      </div>

      <div style={styles.searchContainer}>
        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="Search for services, businesses..."
            style={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch} style={styles.searchButton}>
            <Search size={20} />
          </button>
        </div>
      </div>

      <div style={styles.categoriesGrid}>
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => handleCategoryClick(category)}
            style={styles.categoryCard}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-8px)';
              e.target.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.25)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
            }}
          >
            <div style={styles.categoryIcon}>
              {category.icon}
            </div>
            
            <h3 style={styles.categoryName}>{category.name}</h3>
            <p style={styles.categoryDesc}>{category.description}</p>
            
            <div style={styles.categoryCount}>
              {category.count} services
            </div>
          </div>
        ))}
      </div>
    </>
  );

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #2d2d2d 100%)',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      color: '#ffffff',
    },
    wrapper: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '2rem',
    },
    header: {
      textAlign: 'center',
      marginBottom: '4rem',
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '3rem',
      borderRadius: '2rem',
    },
    mainTitle: {
      fontSize: '4rem',
      fontWeight: '900',
      background: 'linear-gradient(135deg, #ffffff 0%, #a0a0a0 100%)',
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '0.5rem',
      letterSpacing: '0.1em',
    },
    subtitle: {
      fontSize: '1.5rem',
      fontWeight: '300',
      color: '#b0b0b0',
      marginBottom: '1rem',
    },
    tagline: {
      fontSize: '1.1rem',
      color: '#808080',
      fontStyle: 'italic',
    },
    searchContainer: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '4rem',
    },
    searchBox: {
      display: 'flex',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '2rem',
      overflow: 'hidden',
      maxWidth: '500px',
      width: '100%',
    },
    searchInput: {
      flex: 1,
      padding: '1rem 1.5rem',
      fontSize: '1.1rem',
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: '#ffffff',
      placeholder: '#999999',
    },
    searchButton: {
      background: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)',
      color: '#000000',
      border: 'none',
      padding: '1rem 1.5rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    categoriesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem',
    },
    categoryCard: {
      background: 'rgba(255, 255, 255, 0.08)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      borderRadius: '1.5rem',
      padding: '2.5rem',
      cursor: 'pointer',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
    },
    categoryIcon: {
      marginBottom: '1.5rem',
      color: '#ffffff',
      opacity: 0.9,
    },
    categoryName: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#ffffff',
      marginBottom: '1rem',
    },
    categoryDesc: {
      color: '#b0b0b0',
      lineHeight: 1.6,
      marginBottom: '1.5rem',
    },
    categoryCount: {
      display: 'inline-block',
      background: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)',
      color: '#000000',
      padding: '0.5rem 1rem',
      borderRadius: '1rem',
      fontSize: '0.9rem',
      fontWeight: '600',
    },
    contentContainer: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '1.5rem',
      padding: '2rem',
    },
    backButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      background: 'rgba(255, 255, 255, 0.1)',
      color: '#ffffff',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      padding: '0.75rem 1rem',
      borderRadius: '1rem',
      cursor: 'pointer',
      marginBottom: '2rem',
      transition: 'all 0.3s ease',
    },
    sectionTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#ffffff',
      marginBottom: '2rem',
    },
    categoryHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem',
      marginBottom: '2rem',
    },
    categoryIconLarge: {
      color: '#ffffff',
      opacity: 0.9,
    },
    categoryTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      color: '#ffffff',
      marginBottom: '0.5rem',
    },
    categoryDescription: {
      color: '#b0b0b0',
      fontSize: '1.1rem',
    },
    servicesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '1.5rem',
    },
    serviceCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      borderRadius: '1rem',
      padding: '1.5rem',
      transition: 'all 0.3s ease',
    },
    serviceHeader: {
      marginBottom: '1rem',
    },
    serviceName: {
      fontSize: '1.2rem',
      fontWeight: '600',
      color: '#ffffff',
      marginBottom: '0.5rem',
    },
    serviceInfo: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    serviceType: {
      background: 'rgba(255, 255, 255, 0.2)',
      color: '#ffffff',
      fontSize: '0.8rem',
      padding: '0.3rem 0.8rem',
      borderRadius: '1rem',
      fontWeight: '500',
    },
    rating: {
      color: '#ffd700',
      fontSize: '0.9rem',
      fontWeight: '600',
    },
    serviceDetails: {
      marginBottom: '1rem',
    },
    contactInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#b0b0b0',
      marginBottom: '0.5rem',
      fontSize: '0.9rem',
    },
    callButton: {
      width: '100%',
      background: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)',
      color: '#000000',
      border: 'none',
      padding: '0.75rem',
      borderRadius: '0.75rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
    },
    emptyState: {
      textAlign: 'center',
      padding: '3rem',
    },
    emptyStateIcon: {
      fontSize: '4rem',
      marginBottom: '1rem',
    },
    emptyStateText: {
      color: '#b0b0b0',
    },
    floatingButton: {
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      background: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)',
      color: '#000000',
      border: 'none',
      padding: '1rem',
      borderRadius: '50%',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      zIndex: 1000,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {currentView === 'home' && <HomeView />}
        {currentView === 'category' && selectedCategory && <CategoryView />}
        {currentView === 'search' && <SearchResults />}
      </div>
      
      <button style={styles.floatingButton}>
        <Plus size={24} />
      </button>
    </div>
  );
};

export default OddanchatramDirectory;