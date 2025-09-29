"use client";

import { useState, useRef, useEffect } from "react";

export default function NewChatPage() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! How can I help you today?", sender: "ai", timestamp: new Date() }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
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
      "I understand your question. Let me help you with that.",
      "That's an interesting point. Here's what I think...",
      "I've analyzed your request and here's my response.",
      "Thanks for sharing that. Here's some information that might help.",
      "I can assist with that. Here's what you need to know."
    ];
    
    // Simple keyword-based responses
    if (userMessage.toLowerCase().includes("hello") || userMessage.toLowerCase().includes("hi")) {
      return "Hello there! How can I assist you today?";
    }
    if (userMessage.toLowerCase().includes("help")) {
      return "I'm here to help! What do you need assistance with?";
    }
    if (userMessage.toLowerCase().includes("thank")) {
      return "You're welcome! Is there anything else I can help you with?";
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
    if (file) {
      setSelectedFile(file);
    }
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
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

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      backgroundColor: "#f5f5f5"
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: "white",
        padding: "16px 20px",
        borderBottom: "1px solid #ddd",
        display: "flex",
        alignItems: "center",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
      }}>
        <div style={{ fontSize: "24px", marginRight: "12px" }}>➕</div>
        <div>
          <h2 style={{ margin: 0, fontSize: "18px" }}>New Chat</h2>
          <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>Start a new conversation</p>
        </div>
      </div>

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
                maxWidth: "80%",
                padding: "12px 16px",
                borderRadius: "18px",
                backgroundColor: message.sender === "user" ? "#007bff" : "#ffffff",
                color: message.sender === "user" ? "white" : "black",
                wordWrap: "break-word",
                boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                border: message.sender === "ai" ? "1px solid #eee" : "none"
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
                      backgroundColor: '#f5f5f5',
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
                        <div style={{ fontSize: '12px', color: '#666' }}>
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
          backgroundColor: "#e9ecef",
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
        borderTop: "1px solid #ddd",
        backgroundColor: "white"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          border: "1px solid #ddd",
          borderRadius: "9999px",
          padding: "8px 12px",
          backgroundColor: "white"
        }}>
          {/* File upload button */}
          <label htmlFor="file-upload" style={{
            cursor: "pointer",
            fontSize: "18px",
            marginRight: "8px"
          }}>
            📎
          </label>
          <input
            id="file-upload"
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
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
              padding: "8px",
              maxHeight: "150px",
              resize: "none"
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