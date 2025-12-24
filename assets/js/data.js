// DATA PRODUK (Gabungan dari PDF Kontrak & Referensi Website)
const productsDB = [
    // FRAMES
    { id: 1, name: "Main Frame T-170", price: 12500, category: "frame", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/MF-170.jpg" },
    { id: 2, name: "Main Frame T-190", price: 15000, category: "frame", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/MF-190.jpg" },
    { id: 3, name: "Ladder Frame T-90", price: 10000, category: "frame", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/LF-90.jpg" },
    
    // BRACES & ACCESSORIES
    { id: 4, name: "Cross Brace 220cm", price: 8500, category: "aksesoris", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/CB-220.jpg" },
    { id: 5, name: "Cross Brace 193cm", price: 8000, category: "aksesoris", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/CB-193.jpg" },
    { id: 6, name: "Joint Pin", price: 2000, category: "aksesoris", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/Joint-Pin.jpg" },
    { id: 7, name: "Arm Lock / Lock Pen", price: 1500, category: "aksesoris", image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80" },

    // SUPPORT SYSTEM
    { id: 8, name: "Jack Base 60cm", price: 15000, category: "support", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/Jack-Base.jpg" },
    { id: 9, name: "U-Head 60cm", price: 15000, category: "support", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/U-Head.jpg" },
    { id: 10, name: "Pipe Support (TS 90)", price: 25000, category: "support", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/Pipe-Support.jpg" },

    // DECK & STAIRS
    { id: 11, name: "Catwalk / Metal Plank", price: 55000, category: "deck", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/Catwalk.jpg" },
    { id: 12, name: "Tangga (Stair)", price: 65000, category: "deck", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/Stair.jpg" },

    // OTHERS
    { id: 13, name: "Caster Wheel (Roda)", price: 35000, category: "aksesoris", image: "https://scaffoldingsamarinda.com/wp-content/uploads/2023/07/Caster-Wheel.jpg" },
    { id: 14, name: "Swivel Clamp", price: 5000, category: "aksesoris", image: "https://images.unsplash.com/photo-1535732759880-bbd5c7265e3f?auto=format&fit=crop&w=400&q=80" },
    { id: 15, name: "Fixed Clamp", price: 5000, category: "aksesoris", image: "https://images.unsplash.com/photo-1535732759880-bbd5c7265e3f?auto=format&fit=crop&w=400&q=80" },
];

// DATA PROYEK (List Pelanggan)
const projectsDB = [
    { name: "Pabrik Tapioka - Nutrindo Bogarasa MAYORA", location: "Makassar", image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=600&q=80" },
    { name: "Kampus UNM", location: "Makassar", image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80" },
    { name: "Hotel Maleo", location: "Luwuk", image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80" },
    { name: "Kampus UIN", location: "Makassar", image: "https://images.unsplash.com/photo-1590579491624-f98f36d4c763?auto=format&fit=crop&w=600&q=80" },
    { name: "Hotel Citra", location: "Makassar", image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=600&q=80" },
    { name: "Kampus UNIFA", location: "Makassar", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80" },
    { name: "Showroom & Bengkel Daihatsu", location: "Makassar", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" },
    { name: "Astra Honda Motor", location: "Makassar", image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80" },
    { name: "Jameson's Warehouse", location: "Makassar", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80" },
    { name: "Smartclub Trader Wholesale Tanjung Bunga", location: "Makassar", image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=600&q=80" },
    { name: "Universitas BOSOWA", location: "Makassar", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80" },
    { name: "Komplek Badan Diklat BPK RI", location: "Makassar", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=600&q=80" },
    { name: "Showroom & Bengkel Yamaha", location: "Makassar", image: "https://images.unsplash.com/photo-1560179707-f14e90ef3dab?auto=format&fit=crop&w=600&q=80" },
    { name: "Laboratorium Pertanahan", location: "Maros", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80" },
    { name: "Bank BTN", location: "Makassar", image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=600&q=80" },
    { name: "Proyek Elevated Road Segmen-1 (WYC)", location: "Kab. Maros", image: "https://images.unsplash.com/photo-1597586522585-70984852c522?auto=format&fit=crop&w=600&q=80" },
    { name: "Perumahan Java 2 dan Java 3", location: "Makassar", image: "https://images.unsplash.com/photo-1460317442991-0ec2aa9a1521?auto=format&fit=crop&w=600&q=80" },
    { name: "Proyek Bendungan Paselloreng", location: "Wajo", image: "https://images.unsplash.com/photo-1524813685512-52c405195df3?auto=format&fit=crop&w=600&q=80" }
];