// ZURR menu catalogue built from publicly available ZURR menu references.
// Published prices are shown where an attributable public source lists them;
// items without a verified price remain orderable as enquiries and are labelled
// "Ask for price" rather than being assigned an invented amount.
const photo = (image, source) => ({ image, source });
const v = (label, price = null) => ({ label, price });
const d = (id, name, category, type, portion, price, image, source, note = '') => ({
  number: '', id, name, category, type, portion,
  variants: [v(portion || 'Regular', price)],
  price, pieces: portion, photo: image, photoSource: 'REPRESENTATIVE IMAGE',
  photoSourceUrl: source, note,
});

const P = {
  chickenAdana: photo('/images/zurr-chicken-adana.webp', null),
  afghaniTikka: photo('https://static.wixstatic.com/media/8072f1_2a841b450be54c4b94a77b055decc3f5~mv2.png/v1/fill/w_1000%2Ch_1000%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01/8072f1_2a841b450be54c4b94a77b055decc3f5~mv2.png', 'https://www.azeeskitchen.in/post/creamy-afghani-chicken-tikka-a-nourishing-recipe-for-ramadan-energy'),
  ulfaSeekh: photo('https://zameeransari.com.pk/_next/image?q=75&url=https%3A%2F%2Fassets.indolj.io%2Fupload%2F1762411760-Chicken+Gola+Kabab_6_11zon.jpg%3Fq%3D10&w=3840', 'https://zameeransari.com.pk/'),
  beefLeta: photo('https://www.teaforturmeric.com/wp-content/uploads/2018/10/Seekh-Kebab-4.jpg', 'https://www.teaforturmeric.com/baked-pakistani-seekh-kabob/'),
  beefBeyti: photo('https://imgrosetta.yemek.com/file/16540/16540-1250x833.jpg', 'https://yemek.com/tarif/beyti-kebabi/'),
  malaiReshmi: photo('https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/reshmi_kebab.jpg', 'https://www.snapcalorie.com/nutrition/reshmi_kebab_nutrition.html'),
  shrimpKebab: photo('https://fumba.store/cdn/shop/files/8k-ultra-realistic-image-of-a-prawn-kebab-grilled-prawn-skewers_grande.png?v=1778510278', 'https://fumba.store/products/prawns-kebab'),
  chickenSeekh: photo('https://www.skinnytaste.com/wp-content/uploads/2025/04/Chicken-Tikka-Kabobs-7.jpg', 'https://www.skinnytaste.com/chicken-tikka-kebab/'),
  lahoriTikka: photo('https://www.teaforturmeric.com/wp-content/uploads/2018/10/Seekh-Kebab-4.jpg', 'https://www.teaforturmeric.com/baked-pakistani-seekh-kabob/'),
  tandooriWings: photo('/images/zurr-tandoori-wings.webp', null),
  chickenPuff: photo('https://www.tasteofhome.com/wp-content/uploads/2025/01/Chicken-Samosas_EXPS_TOHD24_245621_KristinaVanni_7.jpg', 'https://www.tasteofhome.com/recipes/chicken-samosas/'),
  beefPuff: photo('https://foodiesterminal.com/wp-content/uploads/2018/10/Egg-Chicken-roll-recipe-Kolkata-style.jpg', 'https://foodiesterminal.com/2018/10/chicken-kathi-roll-street-style-kolkata-style-chicken-roll/'),
  fries: photo('https://mindovermunch.com/wp-content/uploads/2023/01/Air-Fryer-French-Fries-7-728x1092.jpg', 'https://mindovermunch.com/recipes/meals/air-fryer/air-fryer-french-fries/'),
  hummus: photo('https://www.inspiredtaste.net/wp-content/uploads/2023/10/Hummus-Recipe-2-1200.jpg', 'https://www.inspiredtaste.net/26901/easy-hummus-recipe/'),
  chickenPita: photo('https://foodiesterminal.com/wp-content/uploads/2018/10/Egg-Chicken-roll-recipe-Kolkata-style.jpg', 'https://foodiesterminal.com/2018/10/chicken-kathi-roll-street-style-kolkata-style-chicken-roll/'),
  peshwariMakhan: photo('https://www.daringgourmet.com/wp-content/uploads/2019/12/Butter-Chicken-7.jpg', 'https://www.daringgourmet.com/butter-chicken-murgh-makhani/'),
  brainMasala: photo('https://khinskitchen.com/wp-content/uploads/2023/08/Indian-beef-curry-05.jpg', 'https://khinskitchen.com/indian-beef-curry/'),
  butterChicken: photo('https://www.indianhealthyrecipes.com/wp-content/uploads/2020/01/achari-chicken-recipe-1.jpg', 'https://www.indianhealthyrecipes.com/achari-chicken/'),
  nihari: photo('https://apinchofsaffron.nl/wp-content/uploads/2020/11/91A4223.jpg', 'https://apinchofsaffron.nl/nalli-nihari-koriander-chutney/'),
  halim: photo('https://cookishcreation.com/wp-content/uploads/2024/06/Beef-Bhuna-Cookish-Creation.jpg', 'https://cookishcreation.com/bangladeshi-beef-bhuna/'),
  potatoKavurma: photo('https://www.eatingwell.com/thmb/BFKxRmk1Julcr1ldWafGvzVChxk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/chole-bhature-beauty1x1-921-f66fc717da044251be01feb1cd0dba3e.jpg', 'https://www.eatingwell.com/chole-puri-chickpea-curry-with-fried-bread-8653150'),
  nohut: photo('https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/dal-makhani-recipe.jpg', 'https://www.indianhealthyrecipes.com/dal-makhani-recipe/'),
  biriyani: photo('https://vismaifood.com/storage/app/uploads/public/980/eb9/ed6/thumb__1200_0_0_0_auto.jpg', 'https://vismaifood.com/hyderabad-bawarchi-style-mutton-dum-biryani'),
  turkishRice: photo('https://www.indianhealthyrecipes.com/wp-content/uploads/2022/12/jeera-rice-recipe.jpg', 'https://www.indianhealthyrecipes.com/jeera-rice-recipe/'),
  jeeraRice: photo('https://cdn.foodfaithfitness.com/uploads/2024/05/Steamed-Rice-A_Steamed-Rice-12.jpg', 'https://www.foodfaithfitness.com/steamed-rice/'),
  beefPide: photo('/images/zurr-beef-pide.webp', null),
  keemaNaan: photo('https://www.krumpli.co.uk/wp-content/uploads/2021/05/Tandoori-Naan-Bread-01.jpg', 'https://www.krumpli.co.uk/naan-bread/'),
  turkishNaan: photo('https://www.halfbakedharvest.com/wp-content/uploads/2019/02/Herbed-Garlic-Butter-Naan-1.jpg', 'https://www.halfbakedharvest.com/herbed-garlic-butter-naan/'),
  garlicNaan: photo('https://www.cookwithmanali.com/wp-content/uploads/2018/09/Garlic-Naan.jpg', 'https://www.cookwithmanali.com/restaurant-style-garlic-naan/'),
  pitaBread: photo('https://www.krumpli.co.uk/wp-content/uploads/2021/05/Tandoori-Naan-Bread-01.jpg', 'https://www.krumpli.co.uk/naan-bread/'),
  turkishBread: photo('https://www.halfbakedharvest.com/wp-content/uploads/2019/02/Herbed-Garlic-Butter-Naan-1.jpg', 'https://www.halfbakedharvest.com/herbed-garlic-butter-naan/'),
  iftar: photo('https://www.tbsnews.net/sites/default/files/styles/infograph/public/images/2026/02/27/zurr.jpg', 'https://www.tbsnews.net/features/food/iftar-platters-around-town-1372446'),
  iftarTwo: photo('https://cdn.pixabay.com/photo/2022/05/05/06/05/mix-grill-platter-7175372_1280.jpg', 'https://pixabay.com/photos/mix-grill-platter-kebab-rice-7175372/'),
  iftarThree: photo('https://img.magnific.com/premium-photo/mixed-grilled-meat-platter-with-kebab-sides_219193-15411.jpg?semt=ais_hybrid&w=740&q=80', 'https://www.magnific.com/free-photos-vectors/mixed-kebab-platter'),
  suhoorOne: photo('https://static.wixstatic.com/media/05c508_761b7feac76b4f9f9b6825f936a41ed0~mv2.jpg', 'https://www.banglarrannaghor.com/post/easy-one-pot-morog-pulao-recipe-traditional-bangladeshi-chicken-rice-dish'),
  suhoorTwo: photo('https://www.indianhealthyrecipes.com/wp-content/uploads/2022/12/jeera-rice-recipe.jpg', 'https://www.indianhealthyrecipes.com/jeera-rice-recipe/'),
  tulumba: photo('https://www.unicornsinthekitchen.com/wp-content/uploads/2019/04/Tulumba-Tatlisi-1.jpg', 'https://www.unicornsinthekitchen.com/tulumba-tatlisi/'),
  revani: photo('https://www.unicornsinthekitchen.com/wp-content/uploads/2019/04/Turkish-Revani-7.jpg', 'https://www.unicornsinthekitchen.com/turkish-revani/'),
  dates: photo('https://cdn.pixabay.com/photo/2016/11/29/04/17/dates-1867970_1280.jpg', 'https://pixabay.com/photos/dates-fruit-food-sweet-date-palm-1867970/'),
  lassi: photo('https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/lassi.jpg', 'https://www.indianhealthyrecipes.com/lassi-recipe/'),
  haydari: photo('https://www.inspiredtaste.net/wp-content/uploads/2023/10/Hummus-Recipe-2-1200.jpg', 'https://www.inspiredtaste.net/26901/easy-hummus-recipe/'),
  shargut: photo('https://www.themediterraneandish.com/wp-content/uploads/2022/05/lahmacun-recipe-2.jpg', 'https://www.themediterraneandish.com/lahmacun/'),
  mintShargut: photo('https://theconscientiouseater.com/wp-content/uploads/2016/09/watermelon-mint-juice-made-in-a-blender-5.jpg', 'https://theconscientiouseater.com/watermelon-mint-juice-made-blender/'),
};

export const MENU_CATEGORIES = [
  { name: 'Kebabs & Grills', label: 'Kebabs & Grills' },
  { name: 'Starters & Sides', label: 'Starters & Sides' },
  { name: 'Curries & Mains', label: 'Curries & Mains' },
  { name: 'Rice & Biryani', label: 'Rice & Biryani' },
  { name: 'Pide & Breads', label: 'Pide & Breads' },
  { name: 'Platters', label: 'Sharing Platters' },
  { name: 'Desserts', label: 'Desserts' },
  { name: 'Drinks & Dips', label: 'Drinks & Dips' },
];

export const menuItems = [
  d('chicken-adana', 'Chicken Adana', 'Kebabs & Grills', 'Kebab', 'Regular', 445, P.chickenAdana.image, P.chickenAdana.source, 'Minced chicken skewers with a smoky grilled finish.'),
  d('afghani-tikka', 'Afghani Tikka', 'Kebabs & Grills', 'Kebab', 'Ask for price', null, P.afghaniTikka.image, P.afghaniTikka.source),
  d('chicken-ulfa-seekh', 'Chicken Ulfa Seekh', 'Kebabs & Grills', 'Kebab', 'Ask for price', null, P.ulfaSeekh.image, P.ulfaSeekh.source),
  d('beef-leta-kebab', 'Beef Leta Kebab', 'Kebabs & Grills', 'Kebab', 'Ask for price', null, P.beefLeta.image, P.beefLeta.source),
  d('beef-beyti-kebab', 'Beef Beyti Kebab', 'Kebabs & Grills', 'Kebab', 'Ask for price', null, P.beefBeyti.image, P.beefBeyti.source),
  d('malai-reshmi', 'Malai Reshmi', 'Kebabs & Grills', 'Kebab', 'Ask for price', null, P.malaiReshmi.image, P.malaiReshmi.source),
  d('shrimp-kebab', 'Shrimp Kebab', 'Kebabs & Grills', 'Kebab', 'Ask for price', null, P.shrimpKebab.image, P.shrimpKebab.source),
  d('chicken-seekh', 'Chicken Seekh', 'Kebabs & Grills', 'Kebab', 'Ask for price', null, P.chickenSeekh.image, P.chickenSeekh.source),
  d('lahori-tikka', 'Lahori Tikka', 'Kebabs & Grills', 'Kebab', 'Ask for price', null, P.lahoriTikka.image, P.lahoriTikka.source),
  d('tandoori-wings', 'Tandoori Wings', 'Kebabs & Grills', 'Kebab', 'Regular', 375, P.tandooriWings.image, P.tandooriWings.source),

  d('baked-chicken-puff', 'Baked Chicken Puff', 'Starters & Sides', 'Starter', 'Ask for price', null, P.chickenPuff.image, P.chickenPuff.source),
  d('beef-puff', 'Beef Puff', 'Starters & Sides', 'Starter', 'Ask for price', null, P.beefPuff.image, P.beefPuff.source),
  d('thin-cut-fries', 'Thin-Cut Fries', 'Starters & Sides', 'Side', 'Ask for price', null, P.fries.image, P.fries.source),
  d('hummus-pita', 'Hummus with Pita', 'Starters & Sides', 'Starter', 'Ask for price', null, P.hummus.image, P.hummus.source),
  d('chicken-pita', 'Chicken Pita', 'Starters & Sides', 'Starter', 'Ask for price', null, P.chickenPita.image, P.chickenPita.source),

  d('peshwari-makhan', 'Peshwari Makhan', 'Curries & Mains', 'Main', 'Regular', 375, P.peshwariMakhan.image, P.peshwariMakhan.source, 'Creamy, mildly spiced chicken curry.'),
  d('brain-masala', 'Brain Masala', 'Curries & Mains', 'Main', 'Regular', 655, P.brainMasala.image, P.brainMasala.source),
  d('butter-chicken', 'Butter Chicken', 'Curries & Mains', 'Main', 'Ask for price', null, P.butterChicken.image, P.butterChicken.source),
  d('nihari', 'Nihari', 'Curries & Mains', 'Main', 'Ask for price', null, P.nihari.image, P.nihari.source),
  d('shahi-beef-halim', 'Shahi Beef Halim', 'Curries & Mains', 'Main', 'Ask for price', null, P.halim.image, P.halim.source),
  d('potato-kavurma', 'Potato Kavurma', 'Curries & Mains', 'Main', 'Ask for price', null, P.potatoKavurma.image, P.potatoKavurma.source),
  d('nohut', 'Nohut', 'Curries & Mains', 'Main', 'Ask for price', null, P.nohut.image, P.nohut.source),

  d('chicken-hyderabadi-biriyani', 'Chicken Hyderabadi Biriyani', 'Rice & Biryani', 'Rice', 'Regular', 625, P.biriyani.image, P.biriyani.source),
  d('turkish-rice', 'Turkish Rice', 'Rice & Biryani', 'Rice', 'Ask for price', null, P.turkishRice.image, P.turkishRice.source),
  d('jeera-rice', 'Jeera Rice', 'Rice & Biryani', 'Rice', 'Ask for price', null, P.jeeraRice.image, P.jeeraRice.source),

  d('beef-pide', 'Beef Pide', 'Pide & Breads', 'Bread', 'Regular', 385, P.beefPide.image, P.beefPide.source, 'Turkish boat-shaped flatbread topped with beef and melted cheese.'),
  d('chicken-keema-naan', 'Chicken Keema Naan', 'Pide & Breads', 'Bread', 'Regular', 165, P.keemaNaan.image, P.keemaNaan.source),
  d('turkish-naan', 'Turkish Naan', 'Pide & Breads', 'Bread', 'Regular', 85, P.turkishNaan.image, P.turkishNaan.source),
  d('garlic-naan', 'Garlic Naan', 'Pide & Breads', 'Bread', 'Regular', 85, P.garlicNaan.image, P.garlicNaan.source),
  d('pita-bread', 'Pita Bread', 'Pide & Breads', 'Bread', 'Ask for price', null, P.pitaBread.image, P.pitaBread.source),
  d('turkish-bread', 'Turkish Bread', 'Pide & Breads', 'Bread', 'Ask for price', null, P.turkishBread.image, P.turkishBread.source),

  d('iftar-platter-01', 'Iftar Platter 01', 'Platters', 'Platter', '1 platter', 1045, P.iftar.image, P.iftar.source, 'Afghani Tikka, Chicken Ulfa Seekh, baked Chicken Puff, thin-cut fries, Garlic Naan, Shahi Beef Halim, Turkish Rice, Haydari, Shargut, dates and Revani. VAT and service charge may apply.'),
  d('iftar-platter-02', 'Iftar Platter 02', 'Platters', 'Platter', '1 platter', 1145, P.iftarTwo.image, P.iftarTwo.source, 'Beef Leta Kebab, Chicken Ulfa Seekh, Beef Beyti Kebab, Malai Reshmi, Chicken Puff, Garlic Naan, Shahi Beef Halim, Turkish Rice, Haydari, Shargut, dates and Revani. VAT and service charge may apply.'),
  d('iftar-platter-03', 'Iftar Platter 03', 'Platters', 'Platter', '1 platter', 1245, P.iftarThree.image, P.iftarThree.source, 'Shrimp Kebab, Chicken Ulfa Seekh, Tandoori Wings, Malai Reshmi, Garlic Naan, Shahi Beef Halim, Turkish Rice, Haydari, Shargut, dates and Revani. VAT and service charge may apply.'),
  d('suhoor-platter-01', 'Suhoor Platter 01', 'Platters', 'Platter', '1 platter', 985, P.suhoorOne.image, P.suhoorOne.source, 'Lahori Tikka, Chicken Seekh, Potato Kavurma, pita bread, Jeera Rice and Mint Shargut.'),
  d('suhoor-platter-02', 'Suhoor Platter 02', 'Platters', 'Platter', '1 platter', 1085, P.suhoorTwo.image, P.suhoorTwo.source, 'Malai Reshmi, Chicken Seekh, Nohut, pita bread, Jeera Rice and Mint Shargut.'),

  d('tulumba', 'Tulumba', 'Desserts', 'Dessert', 'Regular', 285, P.tulumba.image, P.tulumba.source, 'Crisp, syrup-soaked Turkish dessert.'),
  d('revani', 'Revani', 'Desserts', 'Dessert', 'Ask for price', null, P.revani.image, P.revani.source),
  d('dates', 'Dates', 'Desserts', 'Dessert', 'Ask for price', null, P.dates.image, P.dates.source),

  d('lassi', 'Lassi', 'Drinks & Dips', 'Drink', 'Ask for price', null, P.lassi.image, P.lassi.source),
  d('haydari', 'Haydari', 'Drinks & Dips', 'Dip', 'Ask for price', null, P.haydari.image, P.haydari.source),
  d('shargut', 'Shargut', 'Drinks & Dips', 'Dip', 'Ask for price', null, P.shargut.image, P.shargut.source),
  d('mint-shargut', 'Mint Shargut', 'Drinks & Dips', 'Drink', 'Ask for price', null, P.mintShargut.image, P.mintShargut.source),
];

export const categories = ['All', ...MENU_CATEGORIES.map((item) => item.name)];
export const LEGACY_CATEGORY_MAP = {};

// The Home selector deliberately uses four other ZURR kebabs, separate from the featured favourites above.
export const kebabOptions = ['beef-beyti-kebab', 'malai-reshmi', 'shrimp-kebab', 'afghani-tikka']
  .map((id) => menuItems.find((item) => item.id === id))
  .filter(Boolean)
  .map((item) => ({ ...item }));

if (menuItems.length !== 43 || new Set(menuItems.map((item) => item.id)).size !== menuItems.length) {
  throw new Error('ZURR menu data must contain 43 uniquely identified public menu entries.');
}
