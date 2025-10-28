import React from 'react';

const MessageInput = ({ inputValue, setInputValue, onSendMessage, loading }) => {
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            onSendMessage();
        }
    };

    return (
        <div className="input-container">
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter your source and destination..."
                disabled={loading}
            />
            <button 
                onClick={onSendMessage}
                disabled={!inputValue.trim() || loading}
            >
                {loading ? 'Planning...' : 'Send'}
            </button>
        </div>
    );
};

export default MessageInput;