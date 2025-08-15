// Collections data
const collections = [
    {
        id: 'flower',
        title: 'Flowers',
        year: '2023 - 2024',
        image: 'assets/images/artworks/painting10.jpg',
        description: 'This exhibition of floral paintings directly compares the transparent, layered washes of watercolor with the opaque, textured application of oil paint.',
        longDescription: 'This collection presents floral still lifes executed in two distinct mediums: watercolor and oil. The watercolor works utilize transparent washes to build layers of light and color, while the oil paintings employ opaque pigments and visible brushwork to create textured, substantial forms. ',
        artworkIds: [1,4,5,6,8,10,14,22,23,25,27,28,30,31,32,33,36] // References to artworks in this collection
    },
    {
        id: 'scenery',
        title: 'Scenery',
        year: '2024',
        image: 'assets/images/artworks/painting35.jpg',
        description: 'This collection of landscape paintings investigates how changing light, weather, and atmosphere are captured to define the character of a natural scene.',
        longDescription: 'This collection explores the interplay of light and atmosphere across a variety of landscapes. From the crisp morning sun on a coastline to the diffused glow of twilight in a forest clearing, each work captures a distinct moment in time. Together, the works offer a study of how natural settings are perceived and transformed by the shifting quality of light.',
        artworkIds: [11, 12, 17, 18, 19, 20, 34, 35]
    },
    {
        id: 'animal',
        title: 'Animal',
        year: '2022 - 2023',
        image: 'assets/images/artworks/painting13.jpg',
        description: 'A series of animal paintings that transforms familiar creatures into symbols of emotion, myth, and memory.',
        longDescription: 'A captivating collection of animal portraits rendered in oil, this series explores the essence of creature and spirit alike. Each painting blurs the line between wild instinct and symbolic presence, portraying animals not just as beings of the natural world, but as echoes of myth, memory, and imagination.',
        artworkIds: [3, 13]
    },
    {
        id: 'food',
        title: 'Food',
        year: '2023 - Ongoing',
        image: 'assets/images/artworks/painting7.jpg',
        description: 'A vibrant series of paintings that celebrates food and drink as sensual, cultural, and emotional experiences.',
        longDescription: 'This gallery explores the rich world of food and drink through lush, expressive oil paintings that go beyond still life. Each piece captures not just the visual beauty of meals and ingredients, but the stories, rituals, and memories they evoke. From intimate table settings to overflowing feasts, the works invite viewers to taste, remember, and reflect. I\'s a sensory journey where flavor, tradition, and emotion meet on the canvas.',
        artworkIds: [2, 7]
    },
    {
        id: 'women',
        title: 'Women\'s Heritage',
        year: '2023 - Ongoing',
        image: 'assets/images/artworks/painting16.jpg',
        description: 'A powerful collection of paintings honoring women’s heritage through symbols of strength, resilience, and cultural legacy.',
        longDescription: 'This gallery pays tribute to the rich and diverse heritage of women across generations and cultures. Through evocative imagery and layered symbolism, each painting reflects stories of endurance, identity, and transformation. The works celebrate both the personal and collective journeys of women—mothers, daughters, leaders, creators—whose lives have shaped history in seen and unseen ways. It is a visual testament to the strength, spirit, and legacy of womanhood.',
        artworkIds: [9, 15, 16, 26]
    },
    {
        id: 'holiday',
        title: 'Holiday',
        year: '2023 - Ongoing',
        image: 'assets/images/artworks/painting22.jpg',
        description: 'A festive collection of paintings capturing the warmth, wonder, and shared traditions of holidays around the world.',
        longDescription: 'This joyful gallery brings to life the spirit of holidays through vivid, celebratory artworks that span cultures and seasons. Each painting reflects the colors, rituals, and emotions that make these moments special—whether rooted in family, faith, or community. From quiet winter nights to sunlit festival days, the collection invites viewers to relive cherished memories and discover new traditions. It\'s a visual celebration of joy, connection, and the rhythms that mark the passage of time.',
        artworkIds: [21,29]
    }
];

// Artwork data with your paintings
const artworks = [
    {
        id: 1,
        title: "Yellow Flower",
        year: "2025",
        image: "assets/images/artworks/painting1.jpg",
        medium: "Oil on canvas",
        dimensions: "16 x 20 inches (40.6 x 51 cm)",
        price: "$200",
        description: "A pot of yellow flower sitting by the window. A luminous exploration of dawn's first light breaking through morning mist."
    },
    {
        id: 2,
        title: "Happy Hour",
        year: "2024",
        image: "assets/images/artworks/painting2.jpg",
        medium: "Watercolor",
        dimensions: "9 × 12 inches (23 × 31 cm)",
        price: "$150",
    },
    {
        id: 3,
        title: "Koi Ahoy",
        year: "2025",
        image: "assets/images/artworks/painting21.jpg",
        medium: "Watercolor",
        dimensions: "10 x 14 inches (26 x 36 cm)",
        price: "$250",
        description: "Inspired by Mary M Jansen. This drawing is a school of koi fish swimming around in a pond." 
    },
    {
        id: 4,
        title: "Lotus",
        year: "2025",
        image: "assets/images/artworks/painting4.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$150",
        description: "Inspired by Blanca Alvarez. This drawing expresses a group of lotus floating on a small pond"
    },
    {
        id: 5,
        title: "Leaves",
        year: "2024",
        image: "assets/images/artworks/painting5.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 x 36 cm)",
        price: "$150",
        description: "A small pile of maple leaves and other kinds, expressing autumn is around the corner."
    },
    {
        id: 6,
        title: "Hydrangea",
        year: "2025",
        image: "assets/images/artworks/painting6.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$150",
        description: "Inspired by Karen Nai"
    },
    {
        id: 7,
        title: "Lemon Tree",
        year: "2025",
        image: "assets/images/artworks/painting7.jpg",
        medium: "Oil on canvas",
        dimensions: "16 x 20 inches (40.6 x 51 cm)",
        price: "$300",
        description: "A lemon tree overlooking the sea."
    },
    {
        id: 8,
        title: "Rose",
        year: "2025",
        image: "assets/images/artworks/painting8.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$150",
        description: "Two roses in full bloom, meaning spring is around the corner."
    },
    {
        id: 9,
        title: "Blue Beauty",
        year: "2025",
        image: "assets/images/artworks/painting9.jpg",
        medium: "Watercolor",
        dimensions: "10 x 14 inches (26 x 36 cm)",
        price: "$120",
        description: ""
    },
    {
        id: 10,
        title: "Sunflower",
        year: "2025",
        image: "assets/images/artworks/painting10.jpg",
        medium: "Oil on canvas",
        dimensions: "16 × 20 inches (40.6 × 51 cm)",
        price: "$200",
        description: ""
    },
    {
        id: 11,
        title: "Sail",
        year: "2024",
        image: "assets/images/artworks/painting11.jpg",
        medium: "Acrylic and charcoal on canvas",
        dimensions: "40 × 50 inches (101.6 × 127 cm)",
        price: "$8,900",
        description: "People sitting on a boat enjoying the beautiful sunset."
    },
    {
        id: 12,
        title: "Forest Sunshine",
        year: "2024",
        image: "assets/images/artworks/painting12.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$120",
        description: "Bright rays of sunshine glaring through the trees."
    },
    {
        id: 13,
        title: "Giraffe",
        year: "2025",
        image: "assets/images/artworks/painting13.jpg",
        medium: "Watercolor",
        dimensions: "10 x 14 inches (26 x 36 cm)",
        price: "$250",
        description: "A cheeky-looking giraffe chewing on food."
    },
    {
        id: 14,
        title: "Bride",
        year: "2025",
        image: "assets/images/artworks/painting14.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$150",
        description: ""
    },
    {
        id: 15,
        title: "Red Beauty",
        year: "2025",
        image: "assets/images/artworks/painting15.jpg",
        medium: "Watercolor",
        dimensions: "10 x 14 inches (26 x 36 cm)",
        price: "$120",
        description: ""
    },
    {
        id: 16,
        title: "Green Beauty",
        year: "2025",
        image: "assets/images/artworks/painting16.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$120",
        description: ""
    },
    {
        id: 17,
        title: "Copper Flower",
        year: "2024",
        image: "assets/images/artworks/painting17.jpg",
        medium: "Oil and metallic leaf on canvas",
        dimensions: "44 × 56 inches (111.8 × 142.2 cm)",
        price: "$10,500",
        description: ""
    },
    {
        id: 18,
        title: "Deep Sea",
        year: "2024",
        image: "assets/images/artworks/painting18.jpg",
        medium: "Acrylic",
        dimensions: "? × ? inches (? × ? cm)",
        price: "$260",
        description: ""
    },     
    {
        id: 19,
        title: "Highland Valley",
        year: "2025",
        image: "assets/images/artworks/painting19.jpg",
        medium: "Watercolor",
        dimensions: "10 x 14 inches (121.9 × 121.9 cm)",
        price: "$150",
        description: ""
    },
    {      
        id: 20,
        title: "Sailboats",
        year: "2025",
        image: "assets/images/artworks/painting20.jpg",
        medium: "Oil on canvas",
        dimensions: "20 × 20 inches (51 × 51 cm)",
        price: "$300",
        description: ""
    },
    {
        id: 21,
        title: "Christmas 2024",
        year: "2024",
        image: "assets/images/artworks/painting22.jpg",
        medium: "Mixed media on canvas",
        dimensions: "38 × 50 inches (96.5 × 127 cm)",
        price: "$8,800",
        description: ""
    },
    {
        id: 22,
        title: "Iris #1",
        year: "2024",
        image: "assets/images/artworks/painting3.jpg",
        medium: "Watercolor",
        dimensions: "9 × 12 inches (23 × 31 cm)",
        price: "$150",
        description: ""
    },
    {
        id: 23,
        title: "Iris #2",
        year: "2024",
        image: "assets/images/artworks/painting23.jpg",
        medium: "Watercolor",
        dimensions: "9 x 12 inches (23 x 31 cm)",
        price: "$150",
        description: ""
    },
    {
        id: 24,
        title: "Piano",
        year: "2025",
        image: "assets/images/artworks/painting24.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$120",
        description: ""
    },
    {
        id: 25,
        title: "Purple Flower",
        year: "2024",
        image: "assets/images/artworks/painting25.jpg",
        medium: "Watercolor",
        dimensions: "8 x 10 inches (21 x 26 cm)",
        price: "$120",
        description: "A vase of lavender flower."
    },
    {
        id: 26,
        title: "Pink Beauty",
        year: "2025",
        image: "assets/images/artworks/painting26.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$120",
        description: ""
    },
    {
        id: 27,
        title: "Pink Flower",
        year: "2024",
        image: "assets/images/artworks/painting27.jpg",
        medium: "Watercolor",
        dimensions: "10 x 14 inches (26 x 36 cm)",
        price: "$6,800",
        description: ""
    },
    {
        id: 28,
        title: "Spring",
        year: "2024",
        image: "assets/images/artworks/painting28.jpg",
        medium: "Watercolor",
        dimensions: "8 × 10 inches (21 × 26 cm)",
        price: "$150",
        description: "A branch of white cherry blossoms, meaning spring has arrived."
    },
    {
        id: 29,
        title: "Merry Christmas",
        year: "2024",
        image: "assets/images/artworks/painting29.jpg",
        medium: "Watercolor",
        dimensions: "410 x 14 inches (126 x 36 cm)",
        price: "$100",
        description: ""
    },
    {
        id: 30,
        title: "Withered Rose",
        year: "2025",
        image: "assets/images/artworks/painting30.jpg",
        medium: "Watercolor",
        dimensions: "10 x 14 inches (26 x 36 cm)",
        price: "$200",
        description: ""
    },
    {
        id: 31,
        title: "Moonlight Flower",
        year: "2023",
        image: "assets/images/artworks/painting31.jpg",
        medium: "Oil on canvas",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$120",
        description: ""
    },
    {
        id: 32,
        title: "Iris #3",
        year: "2024",
        image: "assets/images/artworks/painting32.jpg",
        medium: "Watercolor",
        dimensions: "9 × 12 inches (23 × 31 cm)",
        price: "$150",
        description: ""
    },
    {
        id: 33,
        title: "Iris #4",
        year: "2024",
        image: "assets/images/artworks/painting33.jpg",
        medium: "Watercolor",
        dimensions: "9 x 12 inches (23 x 31 cm)",
        price: "$150",
        description: ""
    },
    {
        id: 34,
        title: "Ocean Sunset",
        year: "2024",
        image: "assets/images/artworks/painting34.jpg",
        medium: "Watercolor",
        dimensions: "9 × 12 inches (23 × 31 cm)",
        price: "$120",
        description: ""
    },
    {
        id: 35,
        title: "Ocean Waves",
        year: "2025",
        image: "assets/images/artworks/painting35.jpg",
        medium: "Watercolor",
        dimensions: "10 x 14inches (26 x 36cm)",
        price: "$200",
        description: ""
    },
    {
        id: 36,
        title: "Summer",
        year: "2025",
        image: "assets/images/artworks/painting36.jpg",
        medium: "Watercolor",
        dimensions: "10 × 14 inches (26 × 36 cm)",
        price: "$120",
        description: ""
    }
];