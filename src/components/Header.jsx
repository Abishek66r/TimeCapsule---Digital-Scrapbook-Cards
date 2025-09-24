import React from 'react';
import { Nav, Button } from 'react-bootstrap';
import { FaSun, FaMoon, FaImages, FaMagic } from 'react-icons/fa';

const Header = ({ darkMode, toggleTheme, activeTab, setActiveTab }) => {
  return (
    <header className="main-header">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center py-3">
          <div className="d-flex align-items-center">
            <h1 className="h3 mb-0 me-3">
              <span className="text-gradient">Time</span>
              <span style={{ color: 'var(--secondary-color)' }}>Capsule</span>
            </h1>
            <span className="badge-modern">
              Digital Scrapbook Cards
            </span>
          </div>
          
          <div className="d-flex align-items-center gap-3">
            <Nav variant="pills" className="d-none d-md-flex nav-pills-modern">
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'gallery'}
                  onClick={() => setActiveTab('gallery')}
                  className="d-flex align-items-center gap-2"
                >
                  <FaImages />
                  Gallery
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'generator'}
                  onClick={() => setActiveTab('generator')}
                  className="d-flex align-items-center gap-2"
                >
                  <FaMagic />
                  Create Card
                </Nav.Link>
              </Nav.Item>
            </Nav>
            
            <Button 
              variant="outline-light" 
              className="theme-toggle"
              onClick={toggleTheme}
              size="sm"
            >
              {darkMode ? <FaSun /> : <FaMoon />}
              <span className="d-none d-md-inline ms-1">
                {darkMode ? 'Light' : 'Dark'}
              </span>
            </Button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <Nav variant="pills" className="d-md-flex d-md-none justify-content-center nav-pills-modern">
          <Nav.Item>
            <Nav.Link 
              active={activeTab === 'gallery'}
              onClick={() => setActiveTab('gallery')}
              className="d-flex align-items-center gap-2"
            >
              <FaImages />
              Gallery
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link 
              active={activeTab === 'generator'}
              onClick={() => setActiveTab('generator')}
              className="d-flex align-items-center gap-2"
            >
              <FaMagic />
              Create Card
            </Nav.Link>
          </Nav.Item>
        </Nav>
      </div>
    </header>
  );
};

export default Header;