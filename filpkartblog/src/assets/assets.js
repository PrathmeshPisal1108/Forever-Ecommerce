import p_img1 from './p_img1.png'
import p_img2_1 from './p_img2_1.png'
import p_img2_2 from './p_img2_2.png'
import p_img2_3 from './p_img2_3.png'
import p_img2_4 from './p_img2_4.png'
import p_img3 from './p_img3.png'
import p_img4 from './p_img4.png'
import p_img5 from './p_img5.png'
import p_img6 from './p_img6.png'
import p_img7 from './p_img7.png'
import p_img8 from './p_img8.png'
import p_img9 from './p_img9.png'
import p_img10 from './p_img10.png'
import p_img11 from './p_img11.png'
import p_img12 from './p_img12.png'
import p_img13 from './p_img13.png'
import p_img14 from './p_img14.png'
import p_img15 from './p_img15.png'
import p_img16 from './p_img16.png'
import p_img17 from './p_img17.png'
import p_img18 from './p_img18.png'
import p_img19 from './p_img19.png'
import p_img20 from './p_img20.png'
import p_img21 from './p_img21.png'
import p_img22 from './p_img22.png'
import p_img23 from './p_img23.png'
import p_img24 from './p_img24.png'
import p_img25 from './p_img25.png'
import p_img26 from './p_img26.png'
import p_img27 from './p_img27.png'
import p_img28 from './p_img28.png'
import p_img29 from './p_img29.png'
import p_img30 from './p_img30.png'
import p_img31 from './p_img31.png'
import p_img32 from './p_img32.png'
import p_img33 from './p_img33.png'
import p_img34 from './p_img34.png'
import p_img35 from './p_img35.png'
import p_img36 from './p_img36.png'
import p_img37 from './p_img37.png'
import p_img38 from './p_img38.png'
import p_img39 from './p_img39.png'
import p_img40 from './p_img40.png'
import p_img41 from './p_img41.png'
import p_img42 from './p_img42.png'
import p_img43 from './p_img43.png'
import p_img44 from './p_img44.png'
import p_img45 from './p_img45.png'
import p_img46 from './p_img46.png'
import p_img47 from './p_img47.png'
import p_img48 from './p_img48.png'
import p_img49 from './p_img49.png'
import p_img50 from './p_img50.png'
import p_img51 from './p_img51.png'
import p_img52 from './p_img52.png'

import logo from './logo.png'
import hero_img from './hero_img.png'
import cart_icon from './cart_icon.png'
import bin_icon from './bin_icon.png'
import dropdown_icon from './dropdown_icon.png'
import exchange_icon from './exchange_icon.png'
import profile_icon from './profile_icon.png'
import quality_icon from './quality_icon.png'
import search_icon from './search_icon.png'
import star_dull_icon from './star_dull_icon.png'
import star_icon from './star_icon.png'
import support_img from './support_img.png'
import menu_icon from './menu_icon.png'
import about_img from './about_img.png'
import contact_img from './contact_img.png'
import razorpay_logo from './razorpay_logo.png'
import stripe_logo from './stripe_logo.png'
import cross_icon from './cross_icon.png'
import loader_video from './Loader.mp4'

export const assets = {
    logo,
    hero_img,
    cart_icon,
    dropdown_icon,
    exchange_icon,
    profile_icon,
    quality_icon,
    search_icon,
    star_dull_icon,
    star_icon,
    bin_icon,
    support_img,
    menu_icon,
    about_img,
    contact_img,
    razorpay_logo,
    stripe_logo,
    cross_icon,
    loader_video
}

export const products = [
    // ==========================================
    // 1. FLIPKART SCREENSHOT HERO & TECH DEALS
    // ==========================================
    {
        _id: "mob_s25",
        name: "SAMSUNG Galaxy S25 5G (Silver Shadow, 128 GB)",
        description: "Experience next-gen AI with Galaxy S25. Snapdragon 8 Elite processor, 50MP Pro-grade camera, 6.2-inch Dynamic AMOLED 2X 120Hz display, and all-day intelligent battery life.",
        price: 54299,
        originalPrice: 74999,
        discount: 27,
        rating: 4.7,
        ratingCount: 18450,
        image: [
            "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=1000&auto=format",
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000&auto=format"
        ],
        category: "Mobiles",
        subCategory: "Smartphones",
        sizes: ["128 GB", "256 GB"],
        date: 1716900000050,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "elec_aspire14",
        name: "Acer Aspire 14 Intel Core i5 13th Gen Laptop (16 GB / 512 GB SSD)",
        description: "Sleek, lightweight metal chassis with Intel Core i5-1335U, 14-inch Full HD IPS anti-glare display, backlit keyboard, Wi-Fi 6E, and up to 10 hours battery life.",
        price: 57490,
        originalPrice: 72990,
        discount: 21,
        rating: 4.4,
        ratingCount: 6420,
        image: [
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format",
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000&auto=format"
        ],
        category: "Electronics",
        subCategory: "Laptops",
        sizes: ["16GB RAM / 512GB SSD", "16GB RAM / 1TB SSD"],
        date: 1716900000049,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "elec_xiaomitv",
        name: "Xiaomi 43 inch 4K Ultra HD Smart Google TV X Series",
        description: "Bezel-less 4K HDR10+ Dolby Vision display, 30W stereo speakers with Dolby Audio, PatchWall+ with Google TV, and dual-band Wi-Fi.",
        price: 19499,
        originalPrice: 32999,
        discount: 40,
        rating: 4.5,
        ratingCount: 19800,
        image: [
            "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1000&auto=format",
            "https://images.unsplash.com/photo-1461151304267-38535e780c79?q=80&w=1000&auto=format"
        ],
        category: "Appliances",
        subCategory: "Smart TVs",
        sizes: ["43 inch", "55 inch"],
        date: 1716900000048,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "elec_soundbar",
        name: "Zebronics Juke Bar 5.1ch Dolby Atmos 200W Soundbar",
        description: "Transform your living room into a cinema. Deep bass wireless subwoofer, dedicated rear satellite speakers, HDMI ARC, Bluetooth 5.3, and optical inputs.",
        price: 2999,
        originalPrice: 6990,
        discount: 57,
        rating: 4.3,
        ratingCount: 12400,
        image: [
            "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000&auto=format"
        ],
        category: "Electronics",
        subCategory: "Audio",
        sizes: ["Standard 200W"],
        date: 1716900000047,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "mob_pixel9",
        name: "Google Pixel 9 Pro 5G (Hazel, 256 GB)",
        description: "Engineered by Google with Tensor G4 chip, pro triple camera system with 30x Super Res Zoom, 16GB RAM, and 7 years of Pixel Feature Drops.",
        price: 69999,
        originalPrice: 89999,
        discount: 22,
        rating: 4.6,
        ratingCount: 8920,
        image: [
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1000&auto=format",
            "https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=1000&auto=format"
        ],
        category: "Mobiles",
        subCategory: "Smartphones",
        sizes: ["128 GB", "256 GB"],
        date: 1716900000046,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "elec_smartwatch",
        name: "Noise ColorFit Ultra 3 1.96-inch AMOLED Smartwatch (Red Strap)",
        description: "Largest AMOLED display in segment, Bluetooth calling with Tru Sync, metallic finish, 100+ sports modes, 24/7 health tracking, and 7-day battery backup.",
        price: 3799,
        originalPrice: 7999,
        discount: 52,
        rating: 4.3,
        ratingCount: 31200,
        image: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format",
            "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=1000&auto=format"
        ],
        category: "Electronics",
        subCategory: "Wearables",
        sizes: ["Free Size"],
        date: 1716900000045,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "elec_curvedmonitor",
        name: "Samsung 32-inch Full HD Curved Smart Monitor with Speakers",
        description: "1800R curved screen for immersive viewing, ultra-slim bezel, game mode, flicker-free eye saver technology, and dual HDMI ports.",
        price: 8499,
        originalPrice: 16999,
        discount: 50,
        rating: 4.4,
        ratingCount: 5120,
        image: [
            "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1000&auto=format"
        ],
        category: "Electronics",
        subCategory: "Displays",
        sizes: ["27 inch", "32 inch"],
        date: 1716900000044,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "mob_ip16",
        name: "Apple iPhone 16 (Ultramarine, 128 GB)",
        description: "Built for Apple Intelligence. Camera Control button, 48MP Fusion camera with 2x Telephoto, A18 Bionic powerhouse chip, and aerospace-grade aluminium design.",
        price: 74900,
        originalPrice: 79900,
        discount: 6,
        rating: 4.8,
        ratingCount: 24100,
        image: [
            "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1000&auto=format",
            "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?q=80&w=1000&auto=format"
        ],
        category: "Mobiles",
        subCategory: "Smartphones",
        sizes: ["128 GB", "256 GB", "512 GB"],
        date: 1716900000043,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "elec_sonyheadphone",
        name: "Sony WH-1000XM5 Wireless Active Noise Cancelling Headphones",
        description: "Two processors and 8 microphones for world-class noise cancellation, Auto NC Optimizer, 30 hours battery life with quick charging, and crystal-clear hands-free calls.",
        price: 24990,
        originalPrice: 34990,
        discount: 28,
        rating: 4.7,
        ratingCount: 9240,
        image: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format"
        ],
        category: "Electronics",
        subCategory: "Audio",
        sizes: ["Black", "Silver"],
        date: 1716900000042,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "lap_macbookm3",
        name: "Apple MacBook Air M3 Chip (16 GB Unified Memory / 512 GB SSD, Midnight)",
        description: "Supercharged by Apple M3 chip with 8-core CPU and 10-core GPU. Liquid Retina display with 500 nits brightness, MagSafe 3 charging, 1080p FaceTime HD camera, and up to 18 hours battery.",
        price: 99990,
        originalPrice: 114900,
        discount: 13,
        rating: 4.8,
        ratingCount: 5210,
        image: [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000&auto=format",
            "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1000&auto=format"
        ],
        category: "Electronics",
        subCategory: "Laptops",
        sizes: ["256 GB SSD", "512 GB SSD"],
        date: 1716900000041,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "lap_asustuf",
        name: "ASUS TUF Gaming F15 Intel Core i7 12th Gen (16 GB / 512 GB SSD / RTX 3050, 144Hz)",
        description: "Heavyweight military-grade gaming chassis. 144Hz FHD adaptive-sync display, NVIDIA GeForce RTX 3050 4GB GPU, dual fans with anti-dust cooling tunnels, and RGB backlit keyboard.",
        price: 68990,
        originalPrice: 89990,
        discount: 23,
        rating: 4.5,
        ratingCount: 7890,
        image: [
            "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=1000&auto=format"
        ],
        category: "Electronics",
        subCategory: "Laptops",
        sizes: ["16GB RAM / 512GB SSD", "16GB RAM / 1TB SSD"],
        date: 1716900000040,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "elec_ipadair",
        name: "Apple iPad Air 11-inch M2 Chip Liquid Retina (128 GB, Space Grey)",
        description: "Blazing-fast Apple M2 chip, stunning Liquid Retina display with True Tone, 12MP Center Stage front camera, Touch ID, and landscape stereo speakers.",
        price: 54900,
        originalPrice: 59900,
        discount: 8,
        rating: 4.8,
        ratingCount: 7650,
        image: [
            "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1000&auto=format"
        ],
        category: "Electronics",
        subCategory: "Tablets",
        sizes: ["128 GB", "256 GB"],
        date: 1716900000039,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "mob_oneplus12r",
        name: "OnePlus 12R 5G (Cool Blue, 16GB RAM, 256 GB)",
        description: "1.5K 120Hz 4th Gen LTPO ProXDR Display, Snapdragon 8 Gen 2, ultra-fast 100W SUPERVOOC charging, and 5500mAh massive battery.",
        price: 39999,
        originalPrice: 45999,
        discount: 13,
        rating: 4.5,
        ratingCount: 15300,
        image: [
            "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=1000&auto=format"
        ],
        category: "Mobiles",
        subCategory: "Smartphones",
        sizes: ["8GB RAM", "16GB RAM"],
        date: 1716900000038,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 2. APPLIANCES & HOME
    // ==========================================
    {
        _id: "app_airfryer",
        name: "Philips Digital Air Fryer with Rapid Air Technology (4.1 Litre)",
        description: "Fry with up to 90% less fat. 7 preset menus with touch screen, 1400W fast cooking power, easy-to-clean QuickClean basket, dishwasher safe.",
        price: 4999,
        originalPrice: 8995,
        discount: 44,
        rating: 4.5,
        ratingCount: 14200,
        image: [
            "https://images.unsplash.com/photo-1585515320310-259814833e62?q=80&w=1000&auto=format"
        ],
        category: "Appliances",
        subCategory: "Kitchen Appliances",
        sizes: ["4.1 Litre"],
        date: 1716900000037,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "app_otg",
        name: "Bajaj Majesty 16-Litre Oven Toaster Griller (OTG) with Baking Tray",
        description: "Stainless steel body with heating element selector, 0-60 minute timer with auto shut off, baking tray, grill rack, tong, and crumb tray.",
        price: 3299,
        originalPrice: 5490,
        discount: 40,
        rating: 4.3,
        ratingCount: 8900,
        image: [
            "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format"
        ],
        category: "Appliances",
        subCategory: "Kitchen Appliances",
        sizes: ["16 Litre"],
        date: 1716900000036,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 3. SPORTS & FITNESS
    // ==========================================
    {
        _id: "sport_cricketbat",
        name: "SG English Willow Pro Cricket Bat (Full Size, Short Handle)",
        description: "Handcrafted from selected grade English Willow. Huge edges and contoured blade for power hitting, treble spring cane handle for shock absorption, with toe guard fitted.",
        price: 4999,
        originalPrice: 8499,
        discount: 41,
        rating: 4.6,
        ratingCount: 3840,
        image: [
            "https://images.unsplash.com/photo-1531415074868-036b1c57e359?q=80&w=1000&auto=format"
        ],
        category: "Sports",
        subCategory: "Sports & Fitness",
        sizes: ["Full Size SH", "Size 6"],
        date: 1716900000035,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "sport_football",
        name: "Nivia Storm Size 5 High-Durability Match Football",
        description: "Rubberized moulded construction with 32-panel design for true aerodynamic trajectory. All-weather rubber surface ideal for hard ground, turf, and wet conditions.",
        price: 499,
        originalPrice: 999,
        discount: 50,
        rating: 4.4,
        ratingCount: 14200,
        image: [
            "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1000&auto=format"
        ],
        category: "Sports",
        subCategory: "Sports & Fitness",
        sizes: ["Size 5"],
        date: 1716900000034,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "sport_badminton",
        name: "Yonex Nanoray Carbon Light Badminton Racket Set (Pack of 2)",
        description: "Ultra-lightweight graphite frame (77g) with isometric head shape for larger sweet spot. Includes 2 pre-strung rackets, full cover carry bags, and 6 nylon shuttlecocks.",
        price: 2199,
        originalPrice: 4290,
        discount: 48,
        rating: 4.5,
        ratingCount: 9150,
        image: [
            "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format"
        ],
        category: "Sports",
        subCategory: "Sports & Fitness",
        sizes: ["Standard Combo"],
        date: 1716900000033,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "sport_yogamat",
        name: "Boldfit Pro Anti-Tear 10mm Extra Thick Yoga & Exercise Mat",
        description: "High-density NBR non-slip foam with textured surface for ultimate joint cushioning. Moisture-resistant technology, anti-odor, includes easy carry strap for gym and home.",
        price: 799,
        originalPrice: 1999,
        discount: 60,
        rating: 4.5,
        ratingCount: 18900,
        image: [
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format"
        ],
        category: "Sports",
        subCategory: "Sports & Fitness",
        sizes: ["10mm Blue", "10mm Black"],
        date: 1716900000032,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "sport_dumbbells",
        name: "Kakss Cast Iron Hexagonal Rubber Dumbbells Pair (10 kg x 2)",
        description: "Solid cast iron core encased in heavy-duty virgin rubber to protect floors and reduce noise. Contoured knurled chrome handles for non-slip ergonomic grip during workouts.",
        price: 2899,
        originalPrice: 5999,
        discount: 51,
        rating: 4.6,
        ratingCount: 6300,
        image: [
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format"
        ],
        category: "Sports",
        subCategory: "Sports & Fitness",
        sizes: ["10 kg Pair", "5 kg Pair", "15 kg Pair"],
        date: 1716900000031,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 4. KIDS TOYS & GAMES
    // ==========================================
    {
        _id: "toy_rccar",
        name: "High-Speed 4WD Off-Road Stunt RC Monster Truck (Rechargeable)",
        description: "2.4GHz remote with 50-meter control range, dual high-torque motors, shock absorber springs, and oversized anti-skid rubber tires. Reaches speeds up to 25 km/h with 45 mins battery.",
        price: 1499,
        originalPrice: 3499,
        discount: 57,
        rating: 4.4,
        ratingCount: 11200,
        image: [
            "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?q=80&w=1000&auto=format"
        ],
        category: "Toys",
        subCategory: "Toys & Games",
        sizes: ["Red", "Blue"],
        date: 1716900000030,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "toy_lego",
        name: "LEGO Creator 3in1 Mighty Dinosaur Building Blocks Set (31058)",
        description: "Rebuildable 3in1 set featuring a ferocious T-Rex with bright orange eyes, posable joints, opening mouth, and big claws. Rebuilds into a Triceratops or a Pterodactyl. 174 pieces.",
        price: 1299,
        originalPrice: 1799,
        discount: 27,
        rating: 4.8,
        ratingCount: 16400,
        image: [
            "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?q=80&w=1000&auto=format"
        ],
        category: "Toys",
        subCategory: "Toys & Games",
        sizes: ["Standard Box"],
        date: 1716900000029,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "toy_teddybear",
        name: "Ultra-Soft Plush Giant Cuddle Teddy Bear (3 Feet, Butter Cream)",
        description: "Stuffed with 100% hypoallergenic PP virgin cotton. Silky plush fur that is safe for toddlers, non-toxic, washable, and perfect for birthdays and nursery room decoration.",
        price: 899,
        originalPrice: 2499,
        discount: 64,
        rating: 4.7,
        ratingCount: 22100,
        image: [
            "https://images.unsplash.com/photo-1559454403-b8fb88521f11?q=80&w=1000&auto=format"
        ],
        category: "Toys",
        subCategory: "Toys & Games",
        sizes: ["3 Feet", "4 Feet"],
        date: 1716900000028,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "toy_robot",
        name: "Smart Interactive Educational STEM Dancing Robot with Voice Sensor",
        description: "360-degree rotation wheels, LED face emotions, voice repeat recording, and musical dance modes. Teaches early robotics, directions, and songs for children aged 3 to 10.",
        price: 1699,
        originalPrice: 3999,
        discount: 57,
        rating: 4.3,
        ratingCount: 4890,
        image: [
            "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format"
        ],
        category: "Toys",
        subCategory: "Toys & Games",
        sizes: ["White-Cyan"],
        date: 1716900000027,
        bestseller: false,
        flipkartAssured: true
    },

    // ==========================================
    // 5. FURNITURE & HOME LIVING
    // ==========================================
    {
        _id: "furn_officechair",
        name: "Green Soul Monster Ultimate T Ergonomic High-Back Office Chair",
        description: "Heavy-duty magnetic memory foam headrest, 4D adjustable armrests, multi-lock frog tilt mechanism, breathable spandex fabric, and BIFMA Class 4 hydraulic gas lift.",
        price: 14990,
        originalPrice: 24990,
        discount: 40,
        rating: 4.7,
        ratingCount: 8400,
        image: [
            "https://images.unsplash.com/photo-1580481077195-c65d644d6fb2?q=80&w=1000&auto=format"
        ],
        category: "Furniture",
        subCategory: "Furniture & Living",
        sizes: ["Full Black", "Black & Blue"],
        date: 1716900000026,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "furn_sofa",
        name: "Wakefit Modern 3-Seater Fabric Sofa (Royal Blue, High-Density Foam)",
        description: "Constructed with solid Neem wood frame resistant to termites. Premium 320 GSM upholstery with high-resilience foam cushions that retain shape for years.",
        price: 12499,
        originalPrice: 21999,
        discount: 43,
        rating: 4.6,
        ratingCount: 4120,
        image: [
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format"
        ],
        category: "Furniture",
        subCategory: "Furniture & Living",
        sizes: ["3-Seater", "2-Seater"],
        date: 1716900000025,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "furn_coffeetable",
        name: "Solimo Solid Sheesham Wood Center Coffee Table with Storage Shelf",
        description: "Handcrafted from 100% natural seasoned Sheesham rosewood with walnut finish. Solid 1-inch thick top slab with open bottom tier for books, magazines, and remotes.",
        price: 4999,
        originalPrice: 9999,
        discount: 50,
        rating: 4.5,
        ratingCount: 5620,
        image: [
            "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1000&auto=format"
        ],
        category: "Furniture",
        subCategory: "Furniture & Living",
        sizes: ["Walnut Finish"],
        date: 1716900000024,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "furn_tvunit",
        name: "DeckUp Plank Engineered Wood Wall-Mounted TV Unit & Entertainment Center",
        description: "Accommodates up to 55-inch smart TVs. Features 2 large drop-down storage cabinets, open shelves for set-top box and gaming consoles, with cable management ports.",
        price: 3499,
        originalPrice: 7999,
        discount: 56,
        rating: 4.4,
        ratingCount: 13900,
        image: [
            "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=1000&auto=format"
        ],
        category: "Furniture",
        subCategory: "Furniture & Living",
        sizes: ["Dark Wenge", "Oak Finish"],
        date: 1716900000023,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "furn_bed",
        name: "Wakefit Solid Engineered Wood Queen Size Bed with Hydraulic Storage",
        description: "Spacious under-bed box storage with easy-lift German hydraulic mechanism. Melamine scratch-resistant finish with headboard shelving for phone charging and night reading.",
        price: 18999,
        originalPrice: 29999,
        discount: 36,
        rating: 4.7,
        ratingCount: 7420,
        image: [
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1000&auto=format"
        ],
        category: "Furniture",
        subCategory: "Furniture & Living",
        sizes: ["Queen Size (78x60)", "King Size (78x72)"],
        date: 1716900000022,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 6. AUTO ACCESSORIES
    // ==========================================
    {
        _id: "auto_helmet_vega",
        name: "Vega Crux Open Face Motorbike Helmet with Clear Scratch-Resistant Visor",
        description: "High impact ABS shell, quick release metallic buckle, multi-density EPS liner, and front ventilation channels. ISI certified safety for daily commuters.",
        price: 1149,
        originalPrice: 1699,
        discount: 32,
        rating: 4.4,
        ratingCount: 18200,
        image: [
            "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format"
        ],
        category: "Auto Accessories",
        subCategory: "Helmets & Riding Gear",
        sizes: ["M (57-58cm)", "L (59-60cm)"],
        date: 1716900000021,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "auto_helmet_studds",
        name: "Studds Professional Full Face ISI Certified Aerodynamic Motorcycle Helmet",
        description: "Thermoplastic outer shell with UV-resistant polyurethane paint, hygienic interior padding, regulated air intake vents, and silicone-coated anti-fog visor.",
        price: 1899,
        originalPrice: 2750,
        discount: 30,
        rating: 4.5,
        ratingCount: 12300,
        image: [
            "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format"
        ],
        category: "Auto Accessories",
        subCategory: "Helmets & Riding Gear",
        sizes: ["L (59-60cm)", "XL (61-62cm)"],
        date: 1716900000020,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 7. BOOKS & EDUCATION
    // ==========================================
    {
        _id: "book_atomic",
        name: "Atomic Habits: An Easy & Proven Way to Build Good Habits by James Clear",
        description: "The #1 New York Times bestseller with over 15 million copies sold. Learn how microscopic changes can lead to remarkable results across work, health, and personal growth.",
        price: 499,
        originalPrice: 799,
        discount: 37,
        rating: 4.8,
        ratingCount: 48900,
        image: [
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1000&auto=format"
        ],
        category: "Books",
        subCategory: "Self Help & Business",
        sizes: ["Paperback", "Hardcover"],
        date: 1716900000019,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "book_psychology",
        name: "The Psychology of Money: Timeless Lessons on Wealth, Greed, and Happiness",
        description: "19 short stories exploring the strange ways people think about money and teaching you how to make better sense of life's most important financial decisions.",
        price: 349,
        originalPrice: 499,
        discount: 30,
        rating: 4.7,
        ratingCount: 31200,
        image: [
            "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1000&auto=format"
        ],
        category: "Books",
        subCategory: "Self Help & Business",
        sizes: ["Paperback"],
        date: 1716900000018,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 8. 2 WHEELERS & EV COLLECTIBLES
    // ==========================================
    {
        _id: "wheel_scooter_model",
        name: "Ola S1 Pro Electric Scooter Diecast Metal Miniature Model (1:12 Scale)",
        description: "High-precision officially licensed scale model featuring working suspension, steerable handlebar, detailed digital dashboard console, and glossy metallic finish.",
        price: 1999,
        originalPrice: 3499,
        discount: 42,
        rating: 4.5,
        ratingCount: 4200,
        image: [
            "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1000&auto=format"
        ],
        category: "2 Wheelers",
        subCategory: "EV & Miniature Collectibles",
        sizes: ["Midnight Blue", "Liquid Silver"],
        date: 1716900000017,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 9. FOOD & HEALTHCARE
    // ==========================================
    {
        _id: "food_honey_almonds",
        name: "Organic Raw Wild Forest Honey (500g) & California Premium Almonds (500g) Combo",
        description: "100% pure unprocessed wild honey rich in natural enzymes paired with crunchy, nutrient-dense jumbo California almonds. Zero preservatives or artificial sugars.",
        price: 849,
        originalPrice: 1499,
        discount: 43,
        rating: 4.6,
        ratingCount: 8900,
        image: [
            "https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=1000&auto=format"
        ],
        category: "Food & Health",
        subCategory: "Organic Staples",
        sizes: ["1 kg Value Pack"],
        date: 1716900000016,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 10. BEAUTY & PERSONAL CARE
    // ==========================================
    {
        _id: "beauty_maybelline",
        name: "Maybelline New York Super Stay Matte Ink Liquid Lipstick (Long Lasting 16Hr)",
        description: "Flawless matte finish in a range of super saturated shades. Up to 16 hours saturated liquid matte with unique arrow applicator for precise application.",
        price: 499,
        originalPrice: 699,
        discount: 28,
        rating: 4.5,
        ratingCount: 26500,
        image: [
            "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1000&auto=format"
        ],
        category: "Beauty",
        subCategory: "Makeup & Cosmetics",
        sizes: ["Pioneer Red", "Seductress Nude"],
        date: 1716900000015,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 11. FOOTWEAR
    // ==========================================
    {
        _id: "fash_puma_shoes",
        name: "Puma Softride Enzo Evo High-Performance Slip-On Running Shoes",
        description: "Engineered with Puma SOFTRIDE foam for all-day superior cushioning. Breathable mesh upper with molded TPU cage for lateral stability and bold street style.",
        price: 2499,
        originalPrice: 5499,
        discount: 54,
        rating: 4.4,
        ratingCount: 17800,
        image: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format"
        ],
        category: "Footwear",
        subCategory: "Mens Footwear",
        sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
        date: 1716900000014,
        bestseller: true,
        flipkartAssured: true
    },

    // ==========================================
    // 12. FOREVER FASHION & APPAREL CATALOG (p_img1 - p_img52)
    // ==========================================
    {
        _id: "aaaaa",
        name: "Women Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 100,
        originalPrice: 199,
        discount: 50,
        rating: 4.5,
        ratingCount: 8200,
        image: [p_img1],
        category: "Women",
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        date: 1716634345448,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "aaaab",
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
        price: 200,
        originalPrice: 399,
        discount: 50,
        rating: 4.6,
        ratingCount: 9400,
        image: [p_img2_1, p_img2_2, p_img2_3, p_img2_4],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["M", "L", "XL"],
        date: 1716621345448,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "aaaac",
        name: "Girls Round Neck Cotton Top",
        description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves.",
        price: 220,
        originalPrice: 450,
        discount: 51,
        rating: 4.4,
        ratingCount: 5200,
        image: [p_img3],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "L", "XL"],
        date: 1716234545448,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "aaaad",
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "Breathable all-day casual wear t-shirt with reinforced crew neck.",
        price: 110,
        originalPrice: 220,
        discount: 50,
        rating: 4.3,
        ratingCount: 3100,
        image: [p_img4],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "XXL"],
        date: 1716621345448,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "aaaae",
        name: "Women Round Neck Cotton Top",
        description: "Premium cotton everyday comfort top with tailored fit.",
        price: 130,
        originalPrice: 260,
        discount: 50,
        rating: 4.4,
        ratingCount: 4600,
        image: [p_img5],
        category: "Women",
        subCategory: "Topwear",
        sizes: ["M", "L", "XL"],
        date: 1716622345448,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "aaaaf",
        name: "Girls Round Neck Cotton Top",
        description: "Soft breathable cotton top for young girls with easy stretch.",
        price: 140,
        originalPrice: 280,
        discount: 50,
        rating: 4.5,
        ratingCount: 2900,
        image: [p_img6],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "L", "XL"],
        date: 1716623345448,
        bestseller: true,
        flipkartAssured: true
    },
    {
        _id: "aaaag",
        name: "Men Tapered Fit Flat-Front Trousers",
        description: "Smart tailored flat-front trousers designed for contemporary versatility.",
        price: 190,
        originalPrice: 450,
        discount: 58,
        rating: 4.3,
        ratingCount: 4100,
        image: [p_img7],
        category: "Men",
        subCategory: "Bottomwear",
        sizes: ["S", "L", "XL"],
        date: 1716624345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaah",
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "Classic crewneck cotton t-shirt with ultra-soft feel.",
        price: 140,
        originalPrice: 299,
        discount: 53,
        rating: 4.2,
        ratingCount: 3800,
        image: [p_img8],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716625345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaai",
        name: "Girls Round Neck Cotton Top",
        description: "Comfortable girls top crafted from breathable combed cotton.",
        price: 100,
        originalPrice: 200,
        discount: 50,
        rating: 4.4,
        ratingCount: 2200,
        image: [p_img9],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["M", "L", "XL"],
        date: 1716626345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaaj",
        name: "Men Tapered Fit Flat-Front Trousers",
        description: "Modern tapered fit trousers suitable for casual and business wear.",
        price: 110,
        originalPrice: 299,
        discount: 63,
        rating: 4.3,
        ratingCount: 5100,
        image: [p_img10],
        category: "Men",
        subCategory: "Bottomwear",
        sizes: ["S", "L", "XL"],
        date: 1716627345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaak",
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "Breathable and stretch-fit crewneck t-shirt in solid tone.",
        price: 120,
        originalPrice: 250,
        discount: 52,
        rating: 4.5,
        ratingCount: 3600,
        image: [p_img11],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L"],
        date: 1716628345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaal",
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "Premium cotton t-shirt engineered for shape retention.",
        price: 150,
        originalPrice: 300,
        discount: 50,
        rating: 4.4,
        ratingCount: 4200,
        image: [p_img12],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716629345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaam",
        name: "Women Round Neck Cotton Top",
        description: "Soft spun modal cotton blend top designed for luxurious touch.",
        price: 130,
        originalPrice: 280,
        discount: 54,
        rating: 4.6,
        ratingCount: 6100,
        image: [p_img13],
        category: "Women",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716630345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaan",
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "Kids essential soft cotton t-shirt with reinforced seams.",
        price: 160,
        originalPrice: 320,
        discount: 50,
        rating: 4.4,
        ratingCount: 3100,
        image: [p_img14],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716631345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaao",
        name: "Men Tapered Fit Flat-Front Trousers",
        description: "Clean-line regular tapered trousers featuring comfortable flex fabric.",
        price: 140,
        originalPrice: 350,
        discount: 60,
        rating: 4.2,
        ratingCount: 4800,
        image: [p_img15],
        category: "Men",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716632345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaap",
        name: "Girls Round Neck Cotton Top",
        description: "Easy-to-wear girls top that blends comfort and style.",
        price: 170,
        originalPrice: 350,
        discount: 51,
        rating: 4.5,
        ratingCount: 2700,
        image: [p_img16],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716633345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaaq",
        name: "Men Tapered Fit Flat-Front Trousers",
        description: "Contemporary lightweight trousers designed for sharp styling.",
        price: 150,
        originalPrice: 320,
        discount: 53,
        rating: 4.3,
        ratingCount: 3900,
        image: [p_img17],
        category: "Men",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716634345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaar",
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "Kids essential soft cotton t-shirt with ribbed neck.",
        price: 180,
        originalPrice: 360,
        discount: 50,
        rating: 4.5,
        ratingCount: 2300,
        image: [p_img18],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716635345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaas",
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "Active lifestyle cotton t-shirt for boys with comfortable fit.",
        price: 160,
        originalPrice: 320,
        discount: 50,
        rating: 4.4,
        ratingCount: 3400,
        image: [p_img19],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716636345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaat",
        name: "Women Palazzo Pants with Waist Belt",
        description: "Flowy and elegant wide-leg palazzo pants with matching waist tie belt.",
        price: 190,
        originalPrice: 420,
        discount: 55,
        rating: 4.6,
        ratingCount: 5800,
        image: [p_img20],
        category: "Women",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716637345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaau",
        name: "Women Zip-Front Relaxed Fit Jacket",
        description: "Cosy winter jacket with front zipper and insulated lining for chilly days.",
        price: 170,
        originalPrice: 380,
        discount: 55,
        rating: 4.5,
        ratingCount: 4700,
        image: [p_img21],
        category: "Women",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716638345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaav",
        name: "Women Palazzo Pants with Waist Belt",
        description: "Premium breathable palazzo pants designed for all-day chic relaxation.",
        price: 200,
        originalPrice: 450,
        discount: 56,
        rating: 4.7,
        ratingCount: 6300,
        image: [p_img22],
        category: "Women",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716639345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaaw",
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "Classic essential cotton tee for boys with ribbed neckline.",
        price: 180,
        originalPrice: 360,
        discount: 50,
        rating: 4.3,
        ratingCount: 2600,
        image: [p_img23],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716640345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaax",
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "Youth regular fit cotton t-shirt with soft hand feel.",
        price: 210,
        originalPrice: 420,
        discount: 50,
        rating: 4.4,
        ratingCount: 3100,
        image: [p_img24],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716641345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaay",
        name: "Girls Round Neck Cotton Top",
        description: "Charming casual girls top crafted from breathable cotton weave.",
        price: 190,
        originalPrice: 380,
        discount: 50,
        rating: 4.5,
        ratingCount: 4200,
        image: [p_img25],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716642345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaaz",
        name: "Women Zip-Front Relaxed Fit Jacket",
        description: "Warm and trendy zip-up outerwear tailored for urban winter fashion.",
        price: 220,
        originalPrice: 480,
        discount: 54,
        rating: 4.6,
        ratingCount: 5500,
        image: [p_img26],
        category: "Women",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716643345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaba",
        name: "Girls Round Neck Cotton Top",
        description: "Soft touch cotton top for girls with bright colors and easy stretch.",
        price: 200,
        originalPrice: 400,
        discount: 50,
        rating: 4.4,
        ratingCount: 3800,
        image: [p_img27],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716644345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabb",
        name: "Men Slim Fit Relaxed Denim Jacket",
        description: "Timeless trucker-style denim jacket with metallic buttons and dual chest pockets.",
        price: 230,
        originalPrice: 550,
        discount: 58,
        rating: 4.5,
        ratingCount: 7100,
        image: [p_img28],
        category: "Men",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716645345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabc",
        name: "Women Round Neck Cotton Top",
        description: "Versatile basic top for women, perfect for layering or solo wear.",
        price: 210,
        originalPrice: 420,
        discount: 50,
        rating: 4.3,
        ratingCount: 4600,
        image: [p_img29],
        category: "Women",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716646345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabd",
        name: "Girls Round Neck Cotton Top",
        description: "Casual comfort top for young girls featuring lightweight fabric.",
        price: 240,
        originalPrice: 480,
        discount: 50,
        rating: 4.4,
        ratingCount: 3200,
        image: [p_img30],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716647345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabe",
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "Everyday basic crewneck tee in premium pre-shrunk cotton fabric.",
        price: 220,
        originalPrice: 450,
        discount: 51,
        rating: 4.5,
        ratingCount: 5400,
        image: [p_img31],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716648345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabf",
        name: "Men Slim Fit Relaxed Denim Jacket",
        description: "Rugged denim jacket crafted with premium heavy cotton wash.",
        price: 250,
        originalPrice: 599,
        discount: 58,
        rating: 4.6,
        ratingCount: 6800,
        image: [p_img32],
        category: "Men",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716649345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabg",
        name: "Girls Round Neck Cotton Top",
        description: "Everyday staple tee for girls with vibrant style and comfort.",
        price: 230,
        originalPrice: 460,
        discount: 50,
        rating: 4.4,
        ratingCount: 2900,
        image: [p_img33],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716650345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabh",
        name: "Women Zip-Front Relaxed Fit Jacket",
        description: "Lightweight hooded zip jacket for wind and cold protection.",
        price: 260,
        originalPrice: 550,
        discount: 53,
        rating: 4.5,
        ratingCount: 4900,
        image: [p_img34],
        category: "Women",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716651345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabi",
        name: "Women Zip-Front Relaxed Fit Jacket",
        description: "Modern fleece-lined thermal jacket for chilly weather comfort.",
        price: 240,
        originalPrice: 500,
        discount: 52,
        rating: 4.6,
        ratingCount: 5100,
        image: [p_img35],
        category: "Women",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716652345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabj",
        name: "Women Zip-Front Relaxed Fit Jacket",
        description: "Sporty aesthetic jacket with zippered pockets and adjustable hem.",
        price: 270,
        originalPrice: 580,
        discount: 53,
        rating: 4.4,
        ratingCount: 3800,
        image: [p_img36],
        category: "Women",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716653345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabk",
        name: "Women Round Neck Cotton Top",
        description: "Soft-spun modal cotton blend top designed for luxurious touch.",
        price: 250,
        originalPrice: 500,
        discount: 50,
        rating: 4.5,
        ratingCount: 4300,
        image: [p_img37],
        category: "Women",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716654345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabl",
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "Breathable moisture-wicking mens shirt with solid color design.",
        price: 280,
        originalPrice: 560,
        discount: 50,
        rating: 4.3,
        ratingCount: 3200,
        image: [p_img38],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716655345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabm",
        name: "Men Printed Pure Cotton T-shirt",
        description: "Graphic printed t-shirt with modern typography and durable prints.",
        price: 260,
        originalPrice: 520,
        discount: 50,
        rating: 4.4,
        ratingCount: 3700,
        image: [p_img39],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716656345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabn",
        name: "Men Slim Fit Relaxed Denim Jacket",
        description: "Distressed style denim outerwear for a bold adventurous aesthetic.",
        price: 290,
        originalPrice: 650,
        discount: 55,
        rating: 4.6,
        ratingCount: 5900,
        image: [p_img40],
        category: "Men",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716657345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabo",
        name: "Men Round Neck Pure Cotton T-shirt",
        description: "Tailored crewneck t-shirt with athletic fit and clean stitch lines.",
        price: 270,
        originalPrice: 540,
        discount: 50,
        rating: 4.5,
        ratingCount: 4100,
        image: [p_img41],
        category: "Men",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716658345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabp",
        name: "Boy Round Neck Pure Cotton T-shirt",
        description: "Comfortable playtime t-shirt for boys in breathable organic cotton.",
        price: 300,
        originalPrice: 600,
        discount: 50,
        rating: 4.3,
        ratingCount: 2800,
        image: [p_img42],
        category: "Kids",
        subCategory: "Topwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716659345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabq",
        name: "Kid Tapered Slim Fit Trousers",
        description: "Stretchy comfortable trousers for active kids with elastic waistband.",
        price: 280,
        originalPrice: 580,
        discount: 52,
        rating: 4.4,
        ratingCount: 3400,
        image: [p_img43],
        category: "Kids",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716660345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabr",
        name: "Women Zip-Front Relaxed Fit Jacket",
        description: "Quilted insulated jacket designed for cold morning commutes.",
        price: 310,
        originalPrice: 680,
        discount: 54,
        rating: 4.6,
        ratingCount: 5200,
        image: [p_img44],
        category: "Women",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716661345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabs",
        name: "Men Slim Fit Relaxed Denim Jacket",
        description: "Dark wash denim jacket with button flap chest pockets.",
        price: 290,
        originalPrice: 620,
        discount: 53,
        rating: 4.5,
        ratingCount: 4600,
        image: [p_img45],
        category: "Men",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716662345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabt",
        name: "Men Slim Fit Relaxed Denim Jacket",
        description: "Vintage wash trucker jacket designed with reinforced stitching.",
        price: 320,
        originalPrice: 699,
        discount: 54,
        rating: 4.7,
        ratingCount: 6100,
        image: [p_img46],
        category: "Men",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716663345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabu",
        name: "Kid Tapered Slim Fit Trousers",
        description: "Smart casual bottomwear for children made with stretch cotton twill.",
        price: 300,
        originalPrice: 600,
        discount: 50,
        rating: 4.3,
        ratingCount: 2900,
        image: [p_img47],
        category: "Kids",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716664345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabv",
        name: "Men Slim Fit Relaxed Denim Jacket",
        description: "Urban utility denim jacket with relaxed shoulders and heavy-duty buttons.",
        price: 330,
        originalPrice: 720,
        discount: 54,
        rating: 4.6,
        ratingCount: 5700,
        image: [p_img48],
        category: "Men",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716665345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabw",
        name: "Kid Tapered Slim Fit Trousers",
        description: "Versatile casual trousers tailored for kids everyday wear.",
        price: 310,
        originalPrice: 620,
        discount: 50,
        rating: 4.4,
        ratingCount: 3100,
        image: [p_img49],
        category: "Kids",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716666345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabx",
        name: "Kid Tapered Slim Fit Trousers",
        description: "Flat-front cotton pants with adjustable inner waist strap for growing kids.",
        price: 340,
        originalPrice: 680,
        discount: 50,
        rating: 4.5,
        ratingCount: 3600,
        image: [p_img50],
        category: "Kids",
        subCategory: "Bottomwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716667345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaaby",
        name: "Women Zip-Front Relaxed Fit Jacket",
        description: "Softshell waterproof winter jacket with sleek contemporary silhouette.",
        price: 320,
        originalPrice: 699,
        discount: 54,
        rating: 4.7,
        ratingCount: 6200,
        image: [p_img51],
        category: "Women",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716668345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "aaabz",
        name: "Men Slim Fit Relaxed Denim Jacket",
        description: "Classic sherpa-collared denim jacket providing optimum warmth in style.",
        price: 350,
        originalPrice: 750,
        discount: 53,
        rating: 4.8,
        ratingCount: 8100,
        image: [p_img52],
        category: "Men",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL"],
        date: 1716669345448,
        bestseller: false,
        flipkartAssured: true
    },
    {
        _id: "men_shirt_01",
        name: "Oxford Slim Fit Casual Shirt",
        description: "Breathable 100% cotton Oxford casual shirt with button-down collar for everyday smart-casual style.",
        price: 1299,
        originalPrice: 2499,
        discount: 48,
        rating: 4.5,
        ratingCount: 4200,
        image: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format"],
        category: "Men",
        subCategory: "Casual Shirts",
        sizes: ["S", "M", "L", "XL", "XXL"],
        date: 1716670345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "men_jeans_01",
        name: "Stretch Tapered Mid-Wash Denim Jeans",
        description: "Comfort-stretch slim tapered jeans crafted with durable mid-wash indigo denim.",
        price: 1699,
        originalPrice: 3299,
        discount: 48,
        rating: 4.6,
        ratingCount: 5100,
        image: ["https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=600&auto=format"],
        category: "Men",
        subCategory: "Jeans",
        sizes: ["30", "32", "34", "36", "38"],
        date: 1716671345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "men_tshirt_01",
        name: "Supima Cotton Crew Neck T-Shirt",
        description: "Ultra-soft combed Supima cotton crew neck t-shirt with clean tailored fit.",
        price: 699,
        originalPrice: 1299,
        discount: 46,
        rating: 4.4,
        ratingCount: 6800,
        image: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format"],
        category: "Men",
        subCategory: "T-Shirts",
        sizes: ["S", "M", "L", "XL", "XXL"],
        date: 1716672345448,
        bestseller: false,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "men_jacket_01",
        name: "Urban Bomber Zippered Jacket",
        description: "Lightweight water-resistant bomber jacket with ribbed cuffs and utility sleeve pocket.",
        price: 2499,
        originalPrice: 4999,
        discount: 50,
        rating: 4.7,
        ratingCount: 3900,
        image: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format"],
        category: "Men",
        subCategory: "Jackets",
        sizes: ["S", "M", "L", "XL"],
        date: 1716673345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "men_footwear_01",
        name: "Classic White Court Sneakers",
        description: "Minimalist cushioned-sole low-top court sneakers built for all-day urban comfort.",
        price: 2199,
        originalPrice: 3999,
        discount: 45,
        rating: 4.6,
        ratingCount: 4400,
        image: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format"],
        category: "Men",
        subCategory: "Footwear",
        sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
        date: 1716674345448,
        bestseller: false,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "women_dress_01",
        name: "Boho Summer Floral Midi Dress",
        description: "Flowy chiffon floral midi dress with ruffled sleeves and cinched waist tie.",
        price: 1599,
        originalPrice: 3199,
        discount: 50,
        rating: 4.7,
        ratingCount: 5300,
        image: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format"],
        category: "Women",
        subCategory: "Dresses",
        sizes: ["XS", "S", "M", "L", "XL"],
        date: 1716675345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "women_top_01",
        name: "Ribbed Knit Relaxed Puff-Sleeve Top",
        description: "Soft stretch-knit everyday top featuring modern puff sleeves and boat neckline.",
        price: 899,
        originalPrice: 1799,
        discount: 50,
        rating: 4.5,
        ratingCount: 3700,
        image: ["https://images.unsplash.com/photo-1564257631407-4deb1f99d992?q=80&w=600&auto=format"],
        category: "Women",
        subCategory: "Tops & Tees",
        sizes: ["XS", "S", "M", "L", "XL"],
        date: 1716676345448,
        bestseller: false,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "women_ethnic_01",
        name: "Embroidered Anarkali Kurta Palazzo Set",
        description: "Festive cotton-silk Anarkali kurta paired with matching palazzo pants and organza dupatta.",
        price: 2299,
        originalPrice: 4599,
        discount: 50,
        rating: 4.8,
        ratingCount: 6100,
        image: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format"],
        category: "Women",
        subCategory: "Ethnic Wear",
        sizes: ["S", "M", "L", "XL", "XXL"],
        date: 1716677345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "women_handbag_01",
        name: "Structured Faux-Leather Tote Handbag",
        description: "Spacious structured tote handbag with gold-tone hardware, zip closure, and detachable strap.",
        price: 1899,
        originalPrice: 3699,
        discount: 49,
        rating: 4.6,
        ratingCount: 2900,
        image: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format"],
        category: "Women",
        subCategory: "Handbags",
        sizes: ["Standard"],
        date: 1716678345448,
        bestseller: false,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "women_heels_01",
        name: "Block Heel Strappy Party Sandals",
        description: "Cushioned footbed block-heel sandals designed for effortless elegance from day to night.",
        price: 1499,
        originalPrice: 2999,
        discount: 50,
        rating: 4.5,
        ratingCount: 2600,
        image: ["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format"],
        category: "Women",
        subCategory: "Heels",
        sizes: ["UK 4", "UK 5", "UK 6", "UK 7", "UK 8"],
        date: 1716679345448,
        bestseller: false,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "kids_boys_01",
        name: "Boys Cotton Graphic Tee & Shorts Set",
        description: "Soft 100% pure cotton 2-piece playwear set with playful dinosaur print and elastic waist shorts.",
        price: 799,
        originalPrice: 1499,
        discount: 47,
        rating: 4.6,
        ratingCount: 3400,
        image: ["https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=600&auto=format"],
        category: "Kids",
        subCategory: "Boys Clothing",
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
        date: 1716680345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "kids_girls_01",
        name: "Girls Pastel Tulle Party Frock",
        description: "Dreamy layered tulle party dress with soft cotton lining and satin waist bow.",
        price: 1099,
        originalPrice: 2199,
        discount: 50,
        rating: 4.7,
        ratingCount: 2800,
        image: ["https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=600&auto=format"],
        category: "Kids",
        subCategory: "Girls Dresses",
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
        date: 1716681345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "kids_baby_01",
        name: "Organic Cotton 5-Piece Newborn Gift Set",
        description: "Ultra-gentle organic cotton bodysuit, cap, mittens, bib, and swaddle blanket for newborns.",
        price: 999,
        originalPrice: 1899,
        discount: 47,
        rating: 4.8,
        ratingCount: 2200,
        image: ["https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=600&auto=format"],
        category: "Kids",
        subCategory: "Baby Care",
        sizes: ["0-3M", "3-6M", "6-12M", "12-18M"],
        date: 1716682345448,
        bestseller: false,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "kids_toys_01",
        name: "Creative 120-Piece Wooden Building Blocks",
        description: "Non-toxic smooth wooden educational building blocks set for kids' motor and spatial skills.",
        price: 1199,
        originalPrice: 2199,
        discount: 45,
        rating: 4.7,
        ratingCount: 1950,
        image: ["https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=600&auto=format"],
        category: "Kids",
        subCategory: "Toys & Games",
        sizes: ["Standard"],
        date: 1716683345448,
        bestseller: false,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "kids_shoes_01",
        name: "Kids Light-Up Velcro Running Sneakers",
        description: "Lightweight breathable mesh sneakers with easy velcro strap and cushioned non-slip sole.",
        price: 1299,
        originalPrice: 2499,
        discount: 48,
        rating: 4.6,
        ratingCount: 3100,
        image: ["https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=600&auto=format"],
        category: "Kids",
        subCategory: "Shoes",
        sizes: ["UK 10C", "UK 11C", "UK 12C", "UK 13C", "UK 1"],
        date: 1716684345448,
        bestseller: false,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "brand_nike_01",
        name: "Nike Air Max Pulse Running Sneakers",
        description: "Nike Air Max cushioning with breathable engineered mesh upper for responsive street and sport performance.",
        price: 6499,
        originalPrice: 9995,
        discount: 35,
        rating: 4.8,
        ratingCount: 5400,
        image: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format"],
        category: "Footwear",
        subCategory: "Footwear",
        sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
        date: 1716685345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "brand_levis_01",
        name: "Levi's 511 Slim Fit Original Indigo Jeans",
        description: "Authentic Levi's 511 slim fit stretch denim jeans with classic five-pocket styling and signature leather patch.",
        price: 2399,
        originalPrice: 3999,
        discount: 40,
        rating: 4.7,
        ratingCount: 6200,
        image: ["https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=600&auto=format"],
        category: "Men",
        subCategory: "Jeans",
        sizes: ["30", "32", "34", "36", "38"],
        date: 1716686345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "brand_zara_01",
        name: "Zara Tailored Satin Midi Wrap Dress",
        description: "European runway-inspired Zara satin midi wrap dress with draped neckline and belted waist.",
        price: 3490,
        originalPrice: 5990,
        discount: 42,
        rating: 4.8,
        ratingCount: 4100,
        image: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format"],
        category: "Women",
        subCategory: "Dresses",
        sizes: ["XS", "S", "M", "L", "XL"],
        date: 1716687345448,
        bestseller: true,
        flipkartAssured: true,
        inStock: true
    },
    {
        _id: "brand_hm_01",
        name: "H&M Conscious Relaxed Organic Cotton Hoodie",
        description: "H&M Conscious collection heavyweight organic cotton-blend hoodie with soft brushed fleece interior.",
        price: 1499,
        originalPrice: 2499,
        discount: 40,
        rating: 4.6,
        ratingCount: 4800,
        image: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format"],
        category: "Men",
        subCategory: "Winterwear",
        sizes: ["S", "M", "L", "XL", "XXL"],
        date: 1716688345448,
        bestseller: false,
        flipkartAssured: true,
        inStock: true
    }
]