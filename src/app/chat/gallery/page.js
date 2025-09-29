"use client";

import { useState, useEffect, useRef } from "react";

export default function GalleryPage() {
  const [images, setImages] = useState([]);
  const fileInputRef = useRef(null);

  // In a real app, you would fetch images from a database or API
  // For now, we'll simulate with sample data
  useEffect(() => {
    // Simulating fetched images
    const sampleImages = [
      { id: 1, name: "sample1.jpg", url: "https://via.placeholder.com/300x200?text=Sample+Image+1" },
      { id: 2, name: "sample2.jpg", url: "https://via.placeholder.com/300x200?text=Sample+Image+2" },
      { id: 3, name: "sample3.jpg", url: "https://via.placeholder.com/300x200?text=Sample+Image+3" }
    ];
    setImages(sampleImages);
  }, []);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length > 0) {
      const newImages = imageFiles.map((file, index) => ({
        id: images.length + index + 1,
        name: file.name,
        url: URL.createObjectURL(file),
        file: file
      }));
      
      setImages(prevImages => [...newImages, ...prevImages]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const removeImage = (id) => {
    setImages(images.filter(image => image.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🖼️ Gallery</h1>
      <p>นี่คือหน้าแกลเลอรี่</p>
      
      <div style={{ marginTop: "20px" }}>
        <h2>Uploaded Images</h2>
        {images.length > 0 ? (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "16px",
            marginTop: "16px"
          }}>
            {images.map((image) => (
              <div key={image.id} style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
                position: "relative"
              }}>
                <img 
                  src={image.url} 
                  alt={image.name}
                  style={{ width: "100%", height: "150px", objectFit: "cover" }}
                />
                <div style={{ 
                  padding: "8px", 
                  fontSize: "14px", 
                  textAlign: "center",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}>
                  {image.name}
                </div>
                <button
                  onClick={() => removeImage(image.id)}
                  style={{
                    position: "absolute",
                    top: "4px",
                    right: "4px",
                    background: "rgba(255, 255, 255, 0.8)",
                    border: "1px solid #ddd",
                    borderRadius: "50%",
                    width: "24px",
                    height: "24px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p>No images uploaded yet.</p>
        )}
      </div>
      
      <div style={{ marginTop: "30px" }}>
        <h2>Upload New Image</h2>
        <div 
          onClick={triggerFileInput}
          style={{
            border: "2px dashed #007bff",
            borderRadius: "8px",
            padding: "40px",
            textAlign: "center",
            marginTop: "16px",
            cursor: "pointer",
            backgroundColor: "#f8f9fa",
            transition: "background-color 0.2s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e9ecef"}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#f8f9fa"}
        >
          <p style={{ fontSize: "18px", marginBottom: "16px" }}>Click to select images</p>
          <p style={{ color: "#666" }}>or drag and drop images here</p>
          <button style={{
            marginTop: "16px",
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "16px"
          }}>
            Select Images
          </button>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          multiple
          style={{ display: "none" }}
        />
        <p style={{ 
          marginTop: "12px", 
          fontSize: "14px", 
          color: "#666", 
          textAlign: "center" 
        }}>
          Supported formats: JPG, PNG, GIF, WEBP
        </p>
      </div>
    </div>
  );
}