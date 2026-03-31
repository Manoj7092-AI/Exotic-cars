import React from 'react'
import { Link } from 'react-router-dom'
import carsData from '../Data/Cars.json'

const Cars = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Our Exotic Cars</h1>

      <div style={styles.grid}>
        {carsData.map((car) => {
          return (
            <Link to={`/car/${car.id}`} key={car.id} style={styles.cardLink}>
              <div style={styles.card}>
                <img src={car.image} alt={car.name} style={styles.image} />
                <div style={styles.info}>
                  <h3 style={styles.title}>{car.name}</h3>
                  <p style={styles.model}>{car.model}</p>
                  <span style={styles.viewDetails}>View Details &rarr;</span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
  },
  heading: {
    textAlign: 'center',
    marginBottom: '40px',
    fontSize: '2.5rem',
    color: '#333',
    fontWeight: 'bold'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px'
  },
  cardLink: {
    textDecoration: 'none',
    color: 'inherit'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderBottom: '1px solid #ebebeb'
  },
  info: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1
  },
  title: {
    margin: '0 0 5px 0',
    fontSize: '1.5rem',
    color: '#222'
  },
  model: {
    margin: '0 0 15px 0',
    fontSize: '1.1rem',
    color: '#777'
  },
  viewDetails: {
    marginTop: 'auto',
    color: '#007bff',
    fontWeight: 'bold',
    
    fontSize: '0.95rem'
  }
}

export default Cars