
const properties = [
    {
        id: 1,
        title: "Contemporary Family Residence",
        location: "Richmond, Melbourne",
        city: "Melbourne",
        price: 1250000,
        priceLabel: "$1,250,000",
        type: "House",
        listing: "buy",
        beds: 4,
        baths: 3,
        area: "240 m²",
        badge: "Featured",
        description: "A beautifully designed contemporary family residence featuring generous living spaces, refined finishes and a welcoming outdoor area. Ideally positioned in Richmond, close to local cafés, parks and transport.",
        images: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000"
        ]
    },
    {
        id: 2,
        title: "Modern City Apartment",
        location: "Southbank, Melbourne",
        city: "Melbourne",
        price: 650000,
        priceLabel: "$650,000",
        type: "Apartment",
        listing: "buy",
        beds: 2,
        baths: 2,
        area: "110 m²",
        badge: "New listing",
        description: "A stylish city apartment offering comfortable contemporary living, a practical layout and convenient access to Melbourne's restaurants, shopping and cultural attractions.",
        images: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000"
        ]
    },
    {
        id: 3,
        title: "Luxury Coastal Villa",
        location: "Bondi, Sydney",
        city: "Sydney",
        price: 1850000,
        priceLabel: "$1,850,000",
        type: "Villa",
        listing: "buy",
        beds: 5,
        baths: 4,
        area: "320 m²",
        badge: "Premium",
        description: "An elegant coastal-inspired villa with generous accommodation, sophisticated interiors and a relaxed lifestyle setting near the iconic Bondi coastline.",
        images: [
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000"
        ]
    },
    {
        id: 4,
        title: "Bright Urban Apartment",
        location: "New Farm, Brisbane",
        city: "Brisbane",
        price: 650,
        priceLabel: "$650 / week",
        type: "Apartment",
        listing: "rent",
        beds: 2,
        baths: 1,
        area: "95 m²",
        badge: "For rent",
        description: "A bright and comfortable apartment in New Farm, with an easy-to-maintain layout and convenient access to neighbourhood cafés, parks and local amenities.",
        images: [
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
        ]
    },
    {
        id: 5,
        title: "Spacious Garden House",
        location: "Fremantle, Perth",
        city: "Perth",
        price: 780,
        priceLabel: "$780 / week",
        type: "House",
        listing: "rent",
        beds: 3,
        baths: 2,
        area: "180 m²",
        badge: "For rent",
        description: "A welcoming garden home with generous indoor space and a relaxed residential feel, situated in the established Fremantle neighbourhood.",
        images: [
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000"
        ]
    },
    {
        id: 6,
        title: "Elegant Modern Residence",
        location: "Adelaide Hills, Adelaide",
        city: "Adelaide",
        price: 920000,
        priceLabel: "$920,000",
        type: "House",
        listing: "buy",
        beds: 4,
        baths: 2,
        area: "210 m²",
        badge: "Featured",
        description: "A modern residence combining comfortable family accommodation with clean architectural details and a peaceful Adelaide Hills setting.",
        images: [
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1400",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000"
        ]
    }
    
];
properties.forEach(property => {
    property.image = property.images[0];
});