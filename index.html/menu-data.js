// Edit this file to change the menu. Replace any img with your own photo, e.g. "images/cappuccino.jpg"
const u=(id)=>"https://images.unsplash.com/photo-"+id+"?auto=format&fit=crop&w=600&q=80";
const raw=[
 {name:"Cappuccino",price:149,cat:"Coffee",desc:"Rich espresso with creamy steamed milk.",alt:u("1570968915860-54d5c301fa9f")},
 {name:"Cafe Latte",price:159,cat:"Coffee",desc:"Smooth espresso, silky milk, light foam.",alt:u("1509042239860-f550ce710b93")},
 {name:"Americano",price:129,cat:"Coffee",desc:"Bold espresso stretched with hot water.",alt:u("1495474472287-4d71bcdd2085")},
 {name:"Cold Coffee",price:179,cat:"Coffee",desc:"Chilled, creamy and refreshing.",alt:u("1461023058943-07fcbe16d735")},
 {name:"Mocha",price:189,cat:"Coffee",desc:"Espresso meets chocolate and cream.",alt:u("1511920170033-f8396924c348")},
 {name:"Masala Tea",price:79,cat:"Tea",desc:"Spiced, strong and comforting.",alt:u("1544787219-7f47ccb76574")},
 {name:"Brownie",price:119,cat:"Dessert",desc:"Warm, fudgy chocolate brownie.",alt:u("1578985545062-69928b1d9587")},
 {name:"Cheesecake",price:199,cat:"Dessert",desc:"Creamy slice on a buttery base.",alt:u("1551024506-0bccd828d307")},
 {name:"Veg Sandwich",price:149,cat:"Food",desc:"Grilled with fresh veggies and cheese.",alt:u("1528735602780-2552fd46c7af")},
 {name:"Paneer Wrap",price:189,cat:"Food",desc:"Spiced paneer rolled in a soft wrap.",alt:u("1513104890138-7c749659a591")},
 {name:"French Fries",price:129,cat:"Food",desc:"Crispy, golden and salted.",alt:u("1573080496219-bb080dd4f877")},
 {name:"Garlic Bread",price:139,cat:"Food",desc:"Toasted with garlic butter.",alt:u("1573140247632-f8fd74997d5c")}
];
// Photo for each dish = images/<dish-name>.jpg  (e.g. images/cappuccino.jpg, images/cafe-latte.jpg).
// If your own photo is missing, the online sample photo (alt) is used.
export const items=raw.map(i=>({...i,img:"images/"+i.name.toLowerCase().replace(/ /g,"-")+".jpg"}));
