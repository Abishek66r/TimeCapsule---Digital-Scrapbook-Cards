import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useDropzone } from "react-dropzone";
import { Card, Form, Button, Alert } from "react-bootstrap";
import {
  FaUpload,
  FaDownload,
  FaImage,
  FaCalendar,
  FaTag,
  FaFileAlt,
  FaCheck,
  FaMagic,
} from "react-icons/fa";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const CardGenerator = () => {
  const [cardData, setCardData] = useState({
    title: "",
    date: "",
    description: "",
    tags: "",
    image: null,
    cardStyle: "modern",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const previewRef = useRef(null);

  const cardStyles = [
    {
      id: "modern",
      name: "Modern",
      description: "Clean and minimalist design - No image cropping",
      imageStyle: {
        width: "100%",
        height: "auto",
        maxHeight: "500px",
        objectFit: "contain",
        borderRadius: "0",
      },
    },
    {
      id: "classic",
      name: "Classic",
      description: "Traditional scrapbook look - Full image coverage",
      imageStyle: {
        width: "100%",
        height: "auto",
        maxHeight: "450px",
        objectFit: "cover",
        borderRadius: "0",
      },
    },
    {
      id: "elegant",
      name: "Elegant",
      description: "Sophisticated with rounded corners",
      imageStyle: {
        width: "100%",
        height: "auto",
        maxHeight: "480px",
        objectFit: "cover",
        borderRadius: "15px",
      },
    },
    {
      id: "vintage",
      name: "Vintage",
      description: "Retro aesthetic with borders",
      imageStyle: {
        width: "100%",
        height: "auto",
        maxHeight: "460px",
        objectFit: "cover",
        border: "3px solid #8B4513",
        borderRadius: "0",
      },
    },
    {
      id: "minimal",
      name: "Minimal",
      description: "Ultra-simple, no distractions - No cropping",
      imageStyle: {
        width: "100%",
        height: "auto",
        maxHeight: "420px",
        objectFit: "contain",
        borderRadius: "0",
      },
    },
  ];

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCardData((prev) => ({
          ...prev,
          image: e.target.result,
        }));
        setError("");
        setSuccess("✓ Image uploaded successfully!");
        setTimeout(() => setSuccess(""), 3000);
      };
      reader.readAsDataURL(file);
    } else {
      setError("Please upload a valid image file (JPEG, PNG, etc.)");
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif", ".bmp", ".webp"],
    },
    multiple: false,
  });

  const handleInputChange = (field, value) => {
    setCardData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const downloadAsImage = async () => {
    if (!previewRef.current) {
      setError("Please create a card first");
      return;
    }

    setIsGenerating(true);
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
        logging: false,
        useCORS: true,
      });

      const link = document.createElement("a");
      link.download = `timecapsule-${cardData.title || "memory"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      setSuccess("✓ Image downloaded successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadAsPDF = async () => {
    if (!previewRef.current) {
      setError("Please create a card first");
      return;
    }

    setIsGenerating(true);
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("l", "mm", [200, 150]); // Custom size for card

      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 5, 5, imgWidth, imgHeight);
      pdf.save(`timecapsule-${cardData.title || "memory"}.pdf`);

      setSuccess("✓ PDF downloaded successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to generate PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const tagsArray = cardData.tags
    ? cardData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag)
    : [];

  const isFormValid = cardData.image && cardData.title;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="card-generator"
    >
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold mb-3">
          Create Your <span className="text-gradient">Memory</span> Card
        </h2>
        <p className="lead text-muted">
          Upload a photo and add your story. Your card is private and visible
          only to you.
        </p>
        <div className="d-flex justify-content-center gap-2 flex-wrap">
          <span className="badge-modern">
            <FaMagic className="me-1" /> Smart Design
          </span>
          <span className="badge-modern badge-accent">
            <FaCheck className="me-1" /> 100% Private
          </span>
        </div>
      </div>

      {error && (
        <Alert variant="danger" className="alert-modern alert-error mb-4">
          {error}
        </Alert>
      )}

      {success && (
        <Alert variant="success" className="alert-modern alert-success mb-4">
          {success}
        </Alert>
      )}

      <div className="row">
        {/* Input Form */}
        <div className="col-lg-5 mb-4">
          <Card className="p-4 card-glass">
            <h4 className="mb-4 d-flex align-items-center gap-2">
              <FaFileAlt className="text-primary" />
              Create Your Card
            </h4>

            {/* Image Upload */}
            <div className="mb-4">
              <label className="form-label fw-bold d-flex align-items-center gap-2">
                <FaImage className="text-primary" />
                Photo
                {!cardData.image && (
                  <span className="text-danger small">*</span>
                )}
              </label>
              <div
                {...getRootProps()}
                className={`upload-area ${isDragActive ? "dragover" : ""}`}
              >
                <input {...getInputProps()} />
                <div className="text-center">
                  <FaUpload className="fs-2 mb-3 text-primary" />
                  {isDragActive ? (
                    <p className="mb-0 fw-bold">Drop your image here...</p>
                  ) : (
                    <>
                      <p className="mb-2 fw-bold">
                        Drag & drop your photo here
                      </p>
                      <p className="text-muted small mb-0">
                        or click to browse
                      </p>
                      <p className="text-xs text-muted mt-2">
                        Supports: JPG, PNG, GIF, WebP
                      </p>
                    </>
                  )}
                </div>
              </div>
              {cardData.image && (
                <div className="mt-2">
                  <span className="badge-modern badge-accent">
                    <FaCheck className="me-1" /> Image Ready
                  </span>
                </div>
              )}
            </div>

            {/* Card Style Selection */}
            <div className="mb-4">
              <label className="form-label fw-bold d-flex align-items-center gap-2">
                <FaMagic className="text-primary" />
                Card Style
              </label>
              <div className="row g-2">
                {cardStyles.map((style) => (
                  <div key={style.id} className="col-6">
                    <div
                      className={`p-3 border rounded-3 text-center cursor-pointer transition-all ${
                        cardData.cardStyle === style.id
                          ? "border-primary bg-primary bg-opacity-10"
                          : "border-light hover:border-primary"
                      }`}
                      onClick={() => handleInputChange("cardStyle", style.id)}
                      style={{ minHeight: "80px" }}
                    >
                      <div className="fw-bold small">{style.name}</div>
                      <div className="text-xs text-muted">
                        {style.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Title */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold d-flex align-items-center gap-2">
                <FaFileAlt className="text-primary" />
                Title
                {!cardData.title && (
                  <span className="text-danger small">*</span>
                )}
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="Give your memory a title..."
                value={cardData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className="form-input"
              />
            </Form.Group>

            {/* Date */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold d-flex align-items-center gap-2">
                <FaCalendar className="text-primary" />
                Date
              </Form.Label>
              <Form.Control
                type="date"
                value={cardData.date}
                onChange={(e) => handleInputChange("date", e.target.value)}
                className="form-input"
              />
            </Form.Group>

            {/* Description */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Tell your story..."
                value={cardData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                className="form-input"
              />
            </Form.Group>

            {/* Tags */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold d-flex align-items-center gap-2">
                <FaTag className="text-primary" />
                Tags
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="fun, vacation, family (comma separated)"
                value={cardData.tags}
                onChange={(e) => handleInputChange("tags", e.target.value)}
                className="form-input"
              />
              <Form.Text className="text-muted">
                Separate tags with commas
              </Form.Text>
            </Form.Group>

            {/* Download Buttons */}
            <div className="d-grid gap-2">
              <Button
                variant="primary"
                onClick={downloadAsImage}
                disabled={isGenerating || !isFormValid}
                className="btn-primary-custom"
              >
                {isGenerating ? (
                  <>
                    <span className="loading-spinner me-2"></span>
                    Generating...
                  </>
                ) : (
                  <>
                    <FaDownload className="me-2" />
                    Download as PNG
                  </>
                )}
              </Button>

              <Button
                variant="outline-primary"
                onClick={downloadAsPDF}
                disabled={isGenerating || !isFormValid}
                className="d-flex align-items-center justify-content-center gap-2"
              >
                <FaDownload />
                Download as PDF
              </Button>
            </div>
          </Card>
        </div>

        {/* Preview */}
        <div className="col-lg-7">
          <Card className="p-4 card-glass">
            <h4 className="mb-4 d-flex align-items-center gap-2">
              <FaImage className="text-primary" />
              Live Preview
              <span className="badge-modern badge-accent ms-auto">
                Real-time
              </span>
            </h4>

            <div className="preview-container">
              {cardData.image ? (
                <div ref={previewRef} className="preview-card">
                  <Card
                    className={`scrapbook-card card-style-${cardData.cardStyle}`}
                  >
                    {cardData.image && (
                      <Card.Img
                        variant="top"
                        src={cardData.image}
                        alt={cardData.title}
                        style={
                          cardStyles.find((s) => s.id === cardData.cardStyle)
                            ?.imageStyle || cardStyles[0].imageStyle
                        }
                      />
                    )}
                    <Card.Body>
                      {cardData.title && (
                        <Card.Title className="fw-bold">
                          {cardData.title}
                        </Card.Title>
                      )}
                      {cardData.date && (
                        <Card.Subtitle className="mb-2 text-muted small">
                          {new Date(cardData.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </Card.Subtitle>
                      )}
                      {cardData.description && (
                        <Card.Text>{cardData.description}</Card.Text>
                      )}
                      {tagsArray.length > 0 && (
                        <div className="mt-3">
                          {tagsArray.map((tag, index) => (
                            <span key={index} className="tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </Card.Body>
                  </Card>
                </div>
              ) : (
                <div className="text-center py-5">
                  <div className="mb-4">
                    <FaImage className="fs-1 text-muted" />
                  </div>
                  <h5 className="text-muted mb-2">
                    Upload an image to see preview
                  </h5>
                  <p className="text-muted small">
                    Your card will appear here as you type
                  </p>
                  <div className="mt-3">
                    <span className="badge-modern">
                      Start by uploading a photo above
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4">
              <div className="alert-modern">
                <div className="d-flex align-items-start gap-3">
                  <div className="flex-shrink-0">
                    <FaCheck className="text-success fs-4" />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Privacy Notice</h6>
                    <p className="small text-muted mb-0">
                      <strong>✓ Your privacy is protected:</strong> All photos
                      and data remain on your device. Nothing is stored on our
                      servers. Your created cards are visible only to you during
                      this session.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default CardGenerator;
