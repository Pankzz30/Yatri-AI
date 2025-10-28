const fallbackImages = {
    'taj mahal': 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=300&fit=crop',
    'red fort': 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop',
    'hawa mahal': 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&h=300&fit=crop',
    'gateway of india': 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop',
    'backwaters': 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=300&fit=crop',
    'goa beach': 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop',
    'palace': 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&h=300&fit=crop',
    'temple': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop',
    'mountain': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    'default': 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop'
};

export const fetchImage = async (query) => {
    try {
        const lowerQuery = query.toLowerCase();
        
        // Find matching image based on keywords
        for (const [keyword, imageUrl] of Object.entries(fallbackImages)) {
            if (lowerQuery.includes(keyword)) {
                return imageUrl;
            }
        }
        
        // Return default if no match found
        return fallbackImages.default;
    } catch (error) {
        console.error('Image fetch error:', error);
        return fallbackImages.default;
    }
};