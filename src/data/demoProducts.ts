export interface DemoProduct {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  image_page: string;
  license: string;
  image?: string;
}

export const demoProducts: DemoProduct[] = [
  {
    id: 1,
    name: "Garri (Yellow)",
    category: "Grains",
    price: 1200,
    unit: "1 paint",
    image_page: "https://commons.wikimedia.org/wiki/File:Bowl_of_Fermented_Cassava_Flour_(Garri).jpg",
    license: "CC BY-SA 4.0",
    image: "https://afrifoodnetwork.com/wp-content/uploads/2023/10/Yellow-garri.jpg",
  },
  {
    id: 2,
    name: "Banana (Ripe)",
    category: "Fruits",
    price: 500,
    unit: "1 bunch",
    image_page: "https://unsplash.com/photos/a-bunch-of-bananas-puP2IMOclo0",
    license: "Unsplash",
    image: "https://eos.com/wp-content/uploads/2024/05/banana-plant-with-ripe-fruits.png.webp",
  },
  {
    id: 3,
    name: "Plantain (Green)",
    category: "Fruits",
    price: 900,
    unit: "1 bunch",
    image_page: "https://images.unsplash.com/photo-1552709607-08d00227833d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGxhbnRhaW58ZW58MHx8MHx8fDA%3D ",
    license: "Unsplash (collection)",
  },
  {
    id: 4,
    name: "Groundnut (Raw)",
    category: "Nuts",
    price: 1500,
    unit: "1 paint",
    image_page: "https://pixabay.com/images/search/groundnuts/",
    license: "Pixabay (royalty-free)",
    image: "https://imgcdn.iar.net.in/d992d54ae97874fee83cbb29d41bcf80044a7a395512a9c73246fe9af44c990dfddf8fba12f8c072ddec1161af02121a138355a054b5cb9acce0f61ff442a697/fit/1000/1000/sm/1/plain/https://assetv2.iar.net.in/organicimages.iar.net.in/8_3_2022/aNM4LPh/81z6FYpk4DL._AC_SX569_.jpg",
  },
  {
    id: 5,
    name: "Yam Tuber",
    category: "Tubers",
    price: 1300,
    unit: "1 tuber",
    image_page: "https://commons.wikimedia.org/wiki/File:Yam_tubers.jpg",
    license: "CC BY-SA 4.0",
    image: "https://apps.lucidcentral.org/pppw_v11/images/entities/yam_tuber_dry_rot_nematode_529/tubers_1.png",
  },
  {
    id: 6,
    name: "Sweet Potato (Basket)",
    category: "Tubers",
    price: 800,
    unit: "1 basket",
    image_page: "https://unsplash.com/photos/a-pile-of-sweet-potatoes-in-a-basket-eB2X4DnIk4c",
    license: "Unsplash",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkBQkweBLd_NFQRY4o33sNnK0UkiZ6m3O47A&s",
  },
  {
    id: 7,
    name: "Fresh Tomatoes (Basket)",
    category: "Vegetables",
    price: 700,
    unit: "1 basket",
    image_page: "https://unsplash.com/s/photos/tomato",
    license: "Unsplash (collection)",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Han0YrpdekJ5ZoQ6U3tFs4g5-hDuGWZL8A&s"
  },
  {
    id: 8,
    name: "Pepper Mix",
    category: "Vegetables",
    price: 500,
    unit: "1 bowl",
    image_page: "https://unsplash.com/s/photos/pepper",
    license: "Unsplash (collection)",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRblZEuGR0iil4BC22PBHBah2EMiu14OLGIfA&s",
  },
  {
    id: 9,
    name: "Cassava Flour (Fufu)",
    category: "Grains",
    price: 1800,
    unit: "1 bag",
    image_page: "https://www.pexels.com/search/cassava%20flour/",
    license: "Pexels (royalty-free)",
    image: "https://insanelygoodrecipes.com/wp-content/uploads/2023/06/Fufu.jpg",
  },
  {
    id: 10,
    name: "Palm Oil (Bottle)",
    category: "Oils",
    price: 2000,
    unit: "1 bottle (1L)",
    image_page: "https://unsplash.com/s/photos/palm-oil",
    license: "Unsplash (collection)",
    image: "https://www.greenqueen.com.hk/wp-content/uploads/2025/02/palm-oil-vs-vegetable-deforestation-climate-change-soybean-canola-1.png",
  },
  {
    id: 11,
    name: "Fresh Fish (Catfish)",
    category: "Protein",
    price: 3500,
    unit: "1 fish",
    image_page: "https://unsplash.com/s/photos/fish-market",
    license: "Unsplash (collection)",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmFED5qt2ReaQhdmioKj0HInrX_adr1ztxlg&s",
  },
];
