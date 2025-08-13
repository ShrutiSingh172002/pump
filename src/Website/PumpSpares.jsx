import React, { useState } from 'react';
import './PumpSpares.css';
import { FaArrowLeft, FaYoutube, FaInstagram, FaFacebook, FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const PumpSpares = () => {
  const navigate = useNavigate();
  
  // Sample data based on the table structure - showing multiple MOC options for parts
  const [pumpParts, setPumpParts] = useState([
    {
      id: 1,
      pumpMake: 'KSB',
      model: 'HDA80',
      size: '80/13',
      partNo: '1106',
      partName: 'Suction Casing',
      moc: 'A743 Gr CA6NM',
      qtyAvailable: 1,
      unitPrice: 180000,
      drawing: '',
      refPartList: ''
    },
    {
      id: 2,
      pumpMake: 'KSB',
      model: 'HDA80',
      size: '80/13',
      partNo: '1106',
      partName: 'Suction Casing',
      moc: 'A216 Gr WCB',
      qtyAvailable: 1,
      unitPrice: 145000,
      drawing: '',
      refPartList: ''
    },
    {
      id: 3,
      pumpMake: 'KSB',
      model: 'HDA80',
      size: '80/13',
      partNo: '1107',
      partName: 'Discharge Casing',
      moc: 'A743 Gr CA6NM',
      qtyAvailable: 1,
      unitPrice: 180000,
      drawing: '',
      refPartList: ''
    },
    {
      id: 4,
      pumpMake: 'KSB',
      model: 'HDA80',
      size: '80/13',
      partNo: '1107',
      partName: 'Discharge Casing',
      moc: 'A216 Gr WCB',
      qtyAvailable: 1,
      unitPrice: 145000,
      drawing: '',
      refPartList: ''
    }
  ]);

  // Filter states
  const [filters, setFilters] = useState({
    pumpMake: '',
    model: '',
    size: '',
    partNo: '',
    partName: '',
    moc: ''
  });

  // Get unique values for dropdowns
  const uniquePumpMakes = [...new Set(pumpParts.map(part => part.pumpMake))];
  const uniqueModels = [...new Set(pumpParts.map(part => part.model))];
  const uniqueSizes = [...new Set(pumpParts.map(part => part.size))];
  const uniquePartNos = [...new Set(pumpParts.map(part => part.partNo))];
  const uniquePartNames = [...new Set(pumpParts.map(part => part.partName))];
  const uniqueMOCs = [...new Set(pumpParts.map(part => part.moc))];

  // Filter parts based on selected filters
  const filteredParts = pumpParts.filter(part => {
    return (
      (!filters.pumpMake || part.pumpMake === filters.pumpMake) &&
      (!filters.model || part.model === filters.model) &&
      (!filters.size || part.size === filters.size) &&
      (!filters.partNo || part.partNo === filters.partNo) &&
      (!filters.partName || part.partName === filters.partName) &&
      (!filters.moc || part.moc === filters.moc)
    );
  });

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addToCart = (partId) => {
    const selectedPart = pumpParts.find(part => part.id === partId);
    if (selectedPart) {
      // Navigate to the bill/quote page with the selected part details
      navigate('/pump-quote', { 
        state: { 
          selectedParts: [selectedPart],
          customerInfo: {
            refNo: generateRefNumber(),
            date: new Date().toLocaleDateString('en-GB'),
            customerName: '',
            customerAddress: '',
            deliveryLocation: 'Mumbai, Maharashtra',
            deliveryWeeks: '2-3 weeks'
          }
        } 
      });
    }
  };

  // Generate a reference number
  const generateRefNumber = () => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `SS/PS/${year}${month}${day}/${random}`;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN').format(price);
  };

  return (
    <>
      <div className="pump-spares-container">
        <Navbar />
        
        <div className="back-arrows" onClick={() => navigate("/products")}>
          <FaArrowLeft />
          <span>Back to Products</span>
        </div>

        <div className="pump-spares-header">
          <h1>Pump Spares</h1>
          <p>High-quality pump spare parts with detailed specifications and pricing</p>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <h3>Filter Parts</h3>
          <div className="filters-grid">
            <div className="filter-group">
              <label>Pump Make:</label>
              <select 
                value={filters.pumpMake} 
                onChange={(e) => handleFilterChange('pumpMake', e.target.value)}
              >
                <option value="">All Makes</option>
                {uniquePumpMakes.map(make => (
                  <option key={make} value={make}>{make}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Model:</label>
              <select 
                value={filters.model} 
                onChange={(e) => handleFilterChange('model', e.target.value)}
              >
                <option value="">All Models</option>
                {uniqueModels.map(model => (
                  <option key={model} value={model}>{model}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Size:</label>
              <select 
                value={filters.size} 
                onChange={(e) => handleFilterChange('size', e.target.value)}
              >
                <option value="">All Sizes</option>
                {uniqueSizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Part No:</label>
              <select 
                value={filters.partNo} 
                onChange={(e) => handleFilterChange('partNo', e.target.value)}
              >
                <option value="">All Part Numbers</option>
                {uniquePartNos.map(partNo => (
                  <option key={partNo} value={partNo}>{partNo}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Part Name:</label>
              <select 
                value={filters.partName} 
                onChange={(e) => handleFilterChange('partName', e.target.value)}
              >
                <option value="">All Part Names</option>
                {uniquePartNames.map(partName => (
                  <option key={partName} value={partName}>{partName}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>MOC:</label>
              <select 
                value={filters.moc} 
                onChange={(e) => handleFilterChange('moc', e.target.value)}
              >
                <option value="">All Materials</option>
                {uniqueMOCs.map(moc => (
                  <option key={moc} value={moc}>{moc}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

                {/* Part Details Card */}
        <div className="part-details-container">
          <div className="part-details-card">
            <div className="part-header">
              <h3>Available Options</h3>
              <p>Select from available MOC options for the selected part</p>
            </div>
            
            {filteredParts.length > 0 ? (
              <>
                {/* Common Specifications */}
                <div className="common-specs">
                  <h4>Part Specifications</h4>
                  <div className="spec-row">
                    <span className="spec-label">Pump Make:</span>
                    <span className="spec-value">{filteredParts[0]?.pumpMake || '-'}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Model:</span>
                    <span className="spec-value">{filteredParts[0]?.model || '-'}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Size:</span>
                    <span className="spec-value">{filteredParts[0]?.size || '-'}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Part No:</span>
                    <span className="spec-value">{filteredParts[0]?.partNo || '-'}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-label">Part Name:</span>
                    <span className="spec-value">{filteredParts[0]?.partName || '-'}</span>
                  </div>
                </div>

                {/* MOC Options Table */}
                <div className="moc-options-section">
                  <h4>Material Options & Pricing</h4>
                  <div className="moc-table-container">
                    <table className="moc-table">
                      <thead>
                        <tr>
                          <th>Material of Construction (MOC)</th>
                          <th>Quantity Available</th>
                          <th>Unit Price</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredParts.map((part) => (
                          <tr key={part.id}>
                            <td className="moc-cell">
                              <strong>{part.moc}</strong>
                              <div className="moc-details">
                                Drawing: {part.drawing || '-'}<br/>
                                Ref Part List: {part.refPartList || '-'}
                              </div>
                            </td>
                            <td>{part.qtyAvailable}</td>
                            <td className="price-cell">₹{formatPrice(part.unitPrice)}</td>
                            <td>
                              <button 
                                className="select-option-btn"
                                onClick={() => addToCart(part.id)}
                                disabled={part.qtyAvailable === 0}
                              >
                                <FaShoppingCart />
                                {part.qtyAvailable === 0 ? 'Out of Stock' : 'Select This Option'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : (
              <div className="no-parts-message">
                <p>No parts match the selected filters. Please adjust your selection.</p>
              </div>
            )}
          </div>
        </div>


      </div>

      {/* Footer */}
      <footer className="footer-audit-paragraph">
        <div className="footer-content">
          <div className="footer-copyright-left">
            <p className="footer-copyright-text">
              © 2025 Shaft & Seal. All rights reserved.
            </p>
          </div>
          
          <div className="footer-social-section">
            <h3 className="footer-heading">Connect With Us</h3>
            <div className="social-icons">
              <a href="https://youtube.com/@shaftnseal?si=rdVfDZ7qPpfzzHxS" target="_blank" rel="noopener noreferrer" title="YouTube">
                <FaYoutube />
              </a>
              <a href="https://www.youtube.com/@shaftnseal" target="_blank" rel="noopener noreferrer" title="Instagram">
                <FaInstagram />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61578595061965" target="_blank" rel="noopener noreferrer" title="Facebook">
                <FaFacebook />
              </a>
              <a href="https://x.com/ShaftnSeal" target="_blank" rel="noopener noreferrer" title="Twitter" className="x-link-text">
                x
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default PumpSpares;
