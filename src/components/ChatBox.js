"use client";

import { useState, useRef, useEffect } from "react";

export default function ChatBox() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! How can I help you today?", sender: "ai", timestamp: new Date() }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (inputValue.trim() === "" && !selectedFile) return;

    // Add user message
    const newUserMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
      file: selectedFile ? {
        name: selectedFile.name,
        type: selectedFile.type,
        size: selectedFile.size,
        url: URL.createObjectURL(selectedFile)
      } : null
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputValue("");
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (imageInputRef.current) imageInputRef.current.value = "";

    // Simulate AI response after a short delay
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: getAIResponse(inputValue),
        sender: "ai",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (userMessage) => {
    // Simple response logic - in a real app, this would call an AI API
    const responses = [
      "ดีจ้า",
      "มีหยังให้ซ่อยจ้า",
      "ขอบคุณจ้า",
      "ชื่อหยัง",
      "คนบ้านใด๋",
      "อีหยังน้อ"
    ];
    
    // Simple keyword-based responses
    if (userMessage.toLowerCase().includes("hello") || userMessage.toLowerCase().includes("hi")) {
      return "Hello there! How can I assist you today?";
    }
    if (userMessage.toLowerCase().includes("help")) {
      return "I'm here to help! What do you need assistance with?";
    }
    if (userMessage.toLowerCase().includes("cat") || userMessage.toLowerCase().includes("貓")) {
      return "I'm a cat-themed AI assistant! 🐱 How can I help you?";
    }
    
    // Random response for other cases
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    // Only accept non-image files
    if (file && !file.type.startsWith('image/')) {
      setSelectedFile(file);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    // Only accept image files
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
    }
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const triggerImageInput = () => {
    imageInputRef.current.click();
  };

  return (
    <div style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      height: "100vh"
    }}>
      {/* Messages container */}
      <div style={{
        flex: 1,
        overflowY: "auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "20px"
      }}>
        {messages.map((message) => (
          <div
            key={message.id}
            style={{
              display: "flex",
              justifyContent: message.sender === "user" ? "flex-end" : "flex-start",
              width: "100%"
            }}
          >
            <div
              style={{
                maxWidth: "70%",
                padding: "12px 16px",
                borderRadius: "18px",
                backgroundColor: message.sender === "user" ? "#007bff" : "#f1f1f1",
                color: message.sender === "user" ? "white" : "black",
                wordWrap: "break-word"
              }}
            >
              {/* File attachment */}
              {message.file && (
                <div style={{ marginBottom: "8px" }}>
                  {message.file.type.startsWith('image/') ? (
                    <div>
                      <img 
                        src={message.file.url} 
                        alt={message.file.name}
                        style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px' }}
                      />
                    </div>
                  ) : (
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '10px',
                      padding: '8px',
                      backgroundColor: 'rgba(0,0,0,0.05)',
                      borderRadius: '4px'
                    }}>
                      <div style={{ fontSize: '24px' }}>
                        {message.file.type.includes('pdf') ? '📄' : 
                         message.file.type.includes('word') ? '📝' : 
                         message.file.type.includes('excel') ? '📊' : 
                         message.file.type.includes('zip') ? '📦' : '📁'}
                      </div>
                      <div>
                        <div style={{ 
                          fontWeight: '500',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          maxWidth: '200px'
                        }}>
                          {message.file.name}
                        </div>
                        <div style={{ fontSize: '12px' }}>
                          {formatFileSize(message.file.size)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Message text */}
              {message.text && (
                <div>{message.text}</div>
              )}
              
              {/* Timestamp */}
              <div style={{ 
                fontSize: "11px", 
                textAlign: "right", 
                marginTop: "4px",
                opacity: 0.7
              }}>
                {formatTime(message.timestamp)}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* File preview */}
      {selectedFile && (
        <div style={{
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          backgroundColor: "#f0f0f0",
          borderRadius: "8px",
          margin: "0 20px 10px",
          padding: "8px 12px"
        }}>
          <div style={{ fontSize: '20px' }}>
            {selectedFile.type.startsWith('image/') ? '🖼️' : 
             selectedFile.type.includes('pdf') ? '📄' : 
             selectedFile.type.includes('word') ? '📝' : 
             selectedFile.type.includes('excel') ? '📊' : 
             selectedFile.type.includes('zip') ? '📦' : '📁'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ 
              fontWeight: '500', 
              whiteSpace: 'nowrap', 
              overflow: 'hidden', 
              textOverflow: 'ellipsis' 
            }}>
              {selectedFile.name}
            </div>
            <div style={{ fontSize: '12px' }}>
              {formatFileSize(selectedFile.size)}
            </div>
          </div>
          <button 
            onClick={removeSelectedFile}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "18px",
              padding: "0"
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Input box */}
      <div style={{
        padding: "20px",
        borderTop: "1px solid #ddd"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          border: "1px solid #ddd",
          borderRadius: "9999px",
          padding: "8px 12px"
        }}>
          {/* File upload buttons */}
          <div style={{ display: "flex", gap: "8px", marginRight: "8px" }}>
            <label 
              onClick={triggerFileInput}
              style={{
                cursor: "pointer",
                fontSize: "18px"
              }}
            >
              📎
            </label>
            <label 
              onClick={triggerImageInput}
              style={{
                cursor: "pointer",
                fontSize: "18px"
              }}
            >
              🖼️
            </label>
          </div>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="*/*"
            style={{ display: "none" }}
          />
          
          <input
            type="file"
            ref={imageInputRef}
            onChange={handleImageChange}
            accept="image/*"
            style={{ display: "none" }}
          />
          
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: "14px",
              padding: "8px"
            }}
          />
          <button 
            onClick={handleSend}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "18px",
              color: inputValue.trim() || selectedFile ? "#007bff" : "#ccc"
            }}
            disabled={!inputValue.trim() && !selectedFile}
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}