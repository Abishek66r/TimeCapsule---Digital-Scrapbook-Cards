import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, Button } from 'react-bootstrap';
import { FaHeart, FaDownload, FaEye, FaStar } from 'react-icons/fa';

// Sample gallery data - these would be pre-made example cards
const sampleCards = [
  {
    id: 1,
    title: "Summer Vacation 2023",
    date: "July 15, 2023",
    description: "Amazing beach trip with family. The sunset was absolutely breathtaking!",
    tags: ["vacation", "beach", "family", "sunset"],
    image: "https://picsum.photos/seed/summer1/400/300.jpg",
    likes: 24,
    featured: true
  },
  {
    id: 2,
    title: "Birthday Celebration",
    date: "March 8, 2023",
    description: "Turned 25 today! Surrounded by friends and lots of cake.",
    tags: ["birthday", "friends", "celebration"],
    image: "https://picsum.photos/seed/birthday1/400/300.jpg",
    likes: 18
  },
  {
    id: 3,
    title: "Mountain Hiking",
    date: "September 22, 2023",
    description: "Reached the summit after a challenging 4-hour hike. The view was worth it!",
    tags: ["hiking", "nature", "adventure", "mountains"],
    image: "https://picsum.photos/seed/mountain1/400/300.jpg",
    likes: 31,
    featured: true
  },
  {
    id: 4,
    title: "Coffee Shop Adventures",
    date: "November 5, 2023",
    description: "Discovered this cozy little coffee shop downtown. Perfect for reading.",
    tags: ["coffee", "reading", "cozy", "downtown"],
    image: "https://picsum.photos/seed/coffee1/400/300.jpg",
    likes: 15
  },
  {
    id: 5,
    title: "Weekend Market",
    date: "April 12, 2023",
    description: "Local farmers market had the freshest produce and handmade crafts.",
    tags: ["market", "local", "fresh", "crafts"],
    image: "https://picsum.photos/seed/market1/400/300.jpg",
    likes: 22
  },
  {
    id: 6,
    title: "Rainy Day Reading",
    date: "October 28, 2023",
    description: "Perfect weather for staying in with a good book and hot chocolate.",
    tags: ["reading", "rainy", "cozy", "books"],
    image: "https://picsum.photos/seed/rainy1/400/300.jpg",
    likes: 19
  }
];

const Gallery = () => {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="gallery-section"
    >
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold mb-3">
          <span className="text-gradient">Inspiration</span> Gallery
        </h2>
        <p className="lead text-muted">
          Discover beautiful scrapbook cards created by our community. 
          <br />
          <small className="d-block mt-2">Get inspired for your own memory creation!</small>
        </p>
        <div className="d-flex justify-content-center gap-2 flex-wrap">
          <span className="badge-modern">
            <FaStar className="me-1" /> Curated Collection
          </span>
          <span className="badge-modern badge-accent">
            {sampleCards.length} Beautiful Cards
          </span>
        </div>
      </div>

      <div className="gallery-grid">
        {sampleCards.map((card) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: card.id * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="fade-in"
          >
            <Card className="scrapbook-card h-100 card-hover-lift">
              {card.featured && (
                <div className="position-absolute top-0 end-0 m-2 z-2">
                  <span className="badge-modern badge-accent">
                    <FaStar className="me-1" /> Featured
                  </span>
                </div>
              )}
              <Card.Img 
                variant="top" 
                src={card.image} 
                alt={card.title}
                style={{ height: '220px', objectFit: 'cover' }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fw-bold">{card.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted small">
                  {card.date}
                </Card.Subtitle>
                <Card.Text className="flex-grow-1 small">
                  {card.description}
                </Card.Text>
                <div className="mb-3">
                  {card.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    onClick={() => setSelectedCard(card)}
                    className="d-flex align-items-center gap-1"
                  >
                    <FaEye /> View
                  </Button>
                  <div className="d-flex align-items-center gap-2 text-muted">
                    <FaHeart style={{ color: 'var(--primary-color)' }} />
                    <small>{card.likes}</small>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* View Card Modal (simplified - in real app would use proper modal) */}
      {selectedCard && (
        <div 
          className="position-fixed top-0 start-0 w-100 h-100 modal-backdrop-modern d-flex align-items-center justify-content-center"
          style={{ zIndex: 1000 }}
          onClick={() => setSelectedCard(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="modal-content-modern"
            style={{ cursor: 'pointer' }}
            onClick={(e) => e.stopPropagation()}
          >
            {selectedCard.featured && (
              <div className="text-center mb-3">
                <span className="badge-modern badge-accent">
                  <FaStar className="me-1" /> Featured Card
                </span>
              </div>
            )}
            <img 
              src={selectedCard.image} 
              alt={selectedCard.title}
              className="img-fluid rounded mb-3"
              style={{ maxHeight: '250px', objectFit: 'cover' }}
            />
            <h3 className="fw-bold">{selectedCard.title}</h3>
            <p className="text-muted mb-3">{selectedCard.date}</p>
            <p className="mb-3">{selectedCard.description}</p>
            <div className="mb-4">
              {selectedCard.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
            <div className="d-flex gap-2">
              <Button variant="primary-custom" className="flex-fill">
                <FaDownload className="me-2" />
                Download Sample
              </Button>
              <Button 
                variant="outline-secondary" 
                onClick={() => setSelectedCard(null)}
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      <div className="text-center mt-5">
        <p className="text-muted">
          Ready to create your own memory card? 
          <Button 
            variant="link" 
            className="text-decoration-none p-0 ms-2 fw-bold"
            onClick={() => window.location.hash = 'generator'}
            style={{ color: 'var(--primary-color)' }}
          >
            Get Started →
          </Button>
        </p>
      </div>
    </motion.div>
  );
};

export default Gallery;