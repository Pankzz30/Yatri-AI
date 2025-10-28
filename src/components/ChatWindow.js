import React from 'react';
import ReactMarkdown from 'react-markdown';

const ChatWindow = ({ messages, loading, conversationState, chatWindowRef }) => {
    return (
        <div className="chat-window" ref={chatWindowRef}>
            {messages.map((message, index) => (
                <div key={index} className={`message ${message.isUser ? 'user-message' : 'bot-message'}`}>
                    <div className="message-content">
                        {message.isMarkdown ? (
                            <ReactMarkdown>{message.content}</ReactMarkdown>
                        ) : (
                            message.content
                        )}
                    </div>
                </div>
            ))}
            {loading && (
                <div className="message bot-message">
                    <div className="message-content typing">
                        {conversationState === 'generating_itinerary' ? 'Generating your itinerary...' : 'Thinking...'}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChatWindow;