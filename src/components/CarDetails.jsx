import React from 'react';
import { useParams, Link } from 'react-router-dom';
import carsData from '../Data/Cars.json';

const CarDetails = () => {
  const { id } = useParams();
  const car = carsData.find((car) => car.id === parseInt(id));

  if (!car) {
    return (
      <div style={styles.container}>
        <h2>Car not found</h2>
        <Link to="/" style={styles.backButton}>Back to Cars</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backButton}>&larr; Back to Cars</Link>
      <div style={styles.card}>
        <img src={car.image} alt={car.name} style={styles.image} />
        <div style={styles.details}>
          <h1 style={styles.title}>{car.name} {car.model}</h1>
          <p style={styles.description}>{car.description}</p>
          <div style={styles.specs}>
            <div style={styles.specItem}>
              <strong>Price:</strong> {car.price}
            </div>
            <div style={styles.specItem}>
              <strong>Top Speed:</strong> {car.topSpeed}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1000px',
    margin: '0 auto',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
  },
  backButton: {
    display: 'inline-block',
    marginBottom: '20px',
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s'
  },
  card: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    flexWrap: 'wrap'
  },
  image: {
    width: '100%',
    maxWidth: '500px',
    objectFit: 'cover'
  },
  details: {
    padding: '30px',
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '15px',
    color: '#333'
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    color: '#666',
    marginBottom: '25px'
  },
  specs: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap'
  },
  specItem: {
    backgroundColor: '#f8f9fa',
    padding: '15px 20px',
    borderRadius: '8px',
    fontSize: '1.2rem',
    color: '#333'
  }
};

export default CarDetails;
