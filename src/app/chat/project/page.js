"use client";

import { useState, useRef } from "react";

export default function ProjectPage() {
  const [files, setFiles] = useState([
    { id: 1, name: "document.pdf", type: "pdf", size: "2.4 MB", date: "2023-05-15" },
    { id: 2, name: "presentation.pptx", type: "ppt", size: "5.1 MB", date: "2023-05-10" },
    { id: 3, name: "spreadsheet.xlsx", type: "xls", size: "1.2 MB", date: "2023-05-05" },
    { id: 4, name: "image.png", type: "image", size: "0.8 MB", date: "2023-05-01" }
  ]);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null); // Ref for image input
  const [uploadedImages, setUploadedImages] = useState([]);

  const getFileIcon = (fileType) => {
    switch (fileType) {
      case 'pdf': return '📄';
      case 'ppt': return '📊';
      case 'xls': return '📈';
      case 'image': return '🖼️';
      case 'doc': return '📝';
      case 'zip': return '📦';
      default: return '📁';
    }
  };

  const handleDeleteFile = (fileId) => {
    setFiles(files.filter(file => file.id !== fileId));
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    
    // Process only non-image files for the file list
    const newFiles = selectedFiles
      .filter(file => !file.type.startsWith('image/'))
      .map((file, index) => {
        const extension = file.name.split('.').pop().toLowerCase();
        
        let type = 'file';
        if (extension === 'pdf') type = 'pdf';
        else if (extension === 'doc' || extension === 'docx') type = 'doc';
        else if (extension === 'xls' || extension === 'xlsx') type = 'xls';
        else if (extension === 'ppt' || extension === 'pptx') type = 'ppt';
        else if (extension === 'zip' || extension === 'rar') type = 'zip';
        
        return {
          id: files.length + index + 1,
          name: file.name,
          type: type,
          size: formatFileSize(file.size),
          date: new Date().toISOString().split('T')[0]
        };
      });
    
    setFiles(prevFiles => [...newFiles, ...prevFiles]);
  };

  const handleImageChange = (e) => {
    const selectedImages = Array.from(e.target.files);
    
    // Process images separately
    const newImagePreviews = selectedImages.map((file, index) => ({
      id: uploadedImages.length + index + 1,
      name: file.name,
      url: URL.createObjectURL(file),
      size: formatFileSize(file.size),
      date: new Date().toISOString().split('T')[0]
    }));
    
    setUploadedImages(prevImages => [...newImagePreviews, ...prevImages]);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const triggerImageInput = () => {
    imageInputRef.current.click();
  };

  const removeImage = (id) => {
    setUploadedImages(uploadedImages.filter(image => image.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📁 Project</h1>
      <p>นี่คือหน้าจัดการโปรเจกต์</p>
      
      <div style={{ marginTop: "20px" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px"
        }}>
          <h2>Project Files</h2>
          <button 
            onClick={triggerFileInput}
            style={{
              padding: "8px 16px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Upload Files
          </button>
        </div>
        
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          multiple
          style={{ display: "none" }}
        />
        
        {files.length > 0 ? (
          <div style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            overflow: "hidden"
          }}>
            {files.map((file) => (
              <div key={file.id} style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 16px",
                borderBottom: "1px solid #eee"
              }}>
                <div style={{ fontSize: "24px", marginRight: "12px" }}>
                  {getFileIcon(file.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: "500" }}>{file.name}</div>
                  <div style={{ fontSize: "14px", color: "#666" }}>
                    {file.size} • {file.date}
                  </div>
                </div>
                <button 
                  onClick={() => handleDeleteFile(file.id)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "18px",
                    color: "#666"
                  }}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p>No files in this project yet.</p>
        )}
      </div>
      
      {/* Dedicated Image Section with Professional Display */}
      <div style={{ marginTop: "30px" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px"
        }}>
          <h2>Project Images</h2>
          <button 
            onClick={triggerImageInput}
            style={{
              padding: "8px 16px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Add Images
          </button>
        </div>
        
        <input
          type="file"
          ref={imageInputRef}
          onChange={handleImageChange}
          accept="image/*"
          multiple
          style={{ display: "none" }}
        />
        
        {uploadedImages.length > 0 ? (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
            marginTop: "16px"
          }}>
            {uploadedImages.map((image) => (
              <div key={image.id} style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                transition: "box-shadow 0.2s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)"}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)"}
              >
                <div style={{ 
                  height: "200px", 
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#f8f9fa"
                }}>
                  <img 
                    src={image.url} 
                    alt={image.name}
                    style={{ 
                      maxWidth: "100%", 
                      maxHeight: "100%", 
                      objectFit: "contain"
                    }}
                  />
                </div>
                <div style={{ 
                  padding: "12px",
                  borderBottom: "1px solid #eee"
                }}>
                  <div style={{ 
                    fontWeight: "500", 
                    fontSize: "14px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {image.name}
                  </div>
                  <div style={{ 
                    fontSize: "12px", 
                    color: "#666",
                    marginTop: "4px",
                    display: "flex",
                    justifyContent: "space-between"
                  }}>
                    <span>{image.size}</span>
                    <span>{image.date}</span>
                  </div>
                </div>
                <div style={{ 
                  padding: "8px 12px",
                  display: "flex",
                  justifyContent: "flex-end"
                }}>
                  <button 
                    onClick={() => removeImage(image.id)}
                    style={{
                      background: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      padding: "4px 8px",
                      cursor: "pointer",
                      fontSize: "12px"
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: "center",
            padding: "40px",
            border: "1px dashed #ddd",
            borderRadius: "8px",
            color: "#666"
          }}>
            <p>No images in this project yet.</p>
            <button 
              onClick={triggerImageInput}
              style={{
                marginTop: "16px",
                padding: "8px 16px",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Add Your First Image
            </button>
          </div>
        )}
      </div>
      
      <div style={{ marginTop: "30px" }}>
        <h2>Create New Document</h2>
        <div style={{
          display: "flex",
          gap: "16px",
          marginTop: "16px"
        }}>
          <button style={{
            padding: "12px 16px",
            backgroundColor: "#fff",
            border: "1px solid #ddd",
            borderRadius: "4px",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px"
          }}>
            <span style={{ fontSize: "24px" }}>📝</span>
            <span>Document</span>
          </button>
          <button style={{
            padding: "12px 16px",
            backgroundColor: "#fff",
            border: "1px solid #ddd",
            borderRadius: "4px",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px"
          }}>
            <span style={{ fontSize: "24px" }}>📊</span>
            <span>Spreadsheet</span>
          </button>
          <button style={{
            padding: "12px 16px",
            backgroundColor: "#fff",
            border: "1px solid #ddd",
            borderRadius: "4px",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px"
          }}>
            <span style={{ fontSize: "24px" }}>📊</span>
            <span>Presentation</span>
          </button>
        </div>
      </div>
    </div>
  );
}