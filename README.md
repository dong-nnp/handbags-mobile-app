Assignment – Favorite List by using AsyncStorage
Instructions
In this assignment, you will be extending the router to support the ability to save and
retrieve a list of favorite handbags by each of the users. They should have the ability to
save any handbags as their favorite handbags, retrieve all their favorite handbags and
remove one or all their favorite handbags.
Assignment Overview
At the end of this assignment, you should have completed the following:
• Create a resource to mockapi.io tool which stores the data of handbags.
• Allowed users to select a handbag and add it to the list of favorites that are saved on
their devices.
• Allowed users to retrieve the list of their favorite handbags from the Favorites List
screen.
• Delete one or all their favorite handbags from their Favorites List on devices.
• The data of handbags come from the mockapi.io tool.
• Screens must be switched back and forth quickly.
Assignment Requirements
In this assignment, you will be supporting the public screens where the users can view all
the handbags by brand and the detail of handbag. The users can retrieve their favorite
handbags, search the handbag by name. They can add a list of handbags to their favorites
and delete (all) the handbag(s). The data was declared as an array of objects. Each item
contains a name representing the item’s name, image and a unique id.
This assignment consists of the following three tasks:
Task 1. UI & Navigation - Assignment 1:
In this task you will implement the screens such as: the Homepage, Detail, Favorites List…
Using some components that support to your screens such as: FlatList, Images, Pressable,
React Navigation (Native Stack, Drawer, Bottom Tabs, …), React Native UI Components
(React Native Elements, Native Base, React Native Paper, Gluestack…), React Hook…
The data of Home and Detail screen come from theo mockapi.io tool. The Home screen will
show all the handbags which belong to the brand (filter handbags by press on a brand at
this screen), handbagName, uri, and percentOff (displayed as a percentage, not a decimal
value). The gender value must stand out on this screen (e.g., styled with a male icon for the
false value). The handbag list should be displayed in descending order by cost and filtered
by brand, retrieved from the MockAPI tool. Using the Bottom Tabs to switch all screens.
Design and arrange this component as good as possible.
The Favorites list will be implemented by AsyncStorage.
Task 2. Detail Screen & Feedback - Assignment 2:
On the Detail screen, you should display all the information about the handbag. Jump to the
area of feedback, The number of ratings is displayed in star form, the comments are clearly
displayed. Ratings are grouped by value so users can quickly refer to them.
Task 3. Favorite Functionality - Assignment 2:
In this task, you will implement the add to favorite list function such that you support retrieve,
create and delete operations. The users can:
• Add/Remove a handbag to favorite list from the Home and Detail Screen if the handbag
does not already exist in the list of favorites.
• Search the handbags.
• Show all the handbags which were added to favorite list from the Favorites List screen.
Task 4. Advanced Features (Bonus) - Assignment 3:
Developing and integrating Advanced Features into Your Expo App by yourself: Gemini AI,
Image Picker, Map,…
Task 5. Optimization & UX - Assignment 3:
Each screen can be switched back and forth quickly.
UI/UX design looks attractive and truly native.
Side effects were adapted fully and reasonably for all screens.
The data for referenced which stores to mockapi.io tool
[
{
"id": "1",
"handbagName": "Galuchat Serpenti Forever Crossbody in Red",
"cost": 2798,
"category": "Crossbody",
"color": ["Red"],
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/b/v/bvlgari-galuchat-serpenti-forever-crossbody-in-red287977_4.jpg",
"brand": "Bvlgari",
"percentOff" : 0.42
},
{
"id": "2",
"handbagName": "Ladies Monogram Print Shoulder Bag",
"category": "Shoulder Bag",
"cost": 215.98,
"color": ["Vanilla","Acorn","Gray"],
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/m/i/michael-kors-ladies-monogram-print-shoulder-bag30h1ggrl8v149_6.jpg",
"percentOff" : 0.55,
"brand": "Michael Kors"
},
{
"id": "3",
"handbagName": "Open Box - Logo Print Large Soft Belt Tote",
"color": ["Silver", "Gray"],
"cost": 583.19,
"category": "Shoulder Bag",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/b/u/burberry-mini-shield-shoulder-bag-8082580_3.jpg",
"brand":"Burberry",
"percentOff" : 0.56
},
{
"id": "4",
"handbagName": "Logo Embroided Shoulder Bag",
"color": ["Red"],
"cost": 595.00,
"category": "Shoulder Bag",
"gender": false,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/f/e/ferragamo-logo-embroided-shoulder-bag-241469-769602_3.jpg",
"brand": "Ferragamo",
"percentOff" : 0.41
},
{
"id": "5",
"handbagName": "Cut Out-Detail Shoulder Bag",
"color": ["Black","Gray"],
"cost": 588.00,
"category": "Shoulder Bag",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/f/e/ferragamo-cut-outdetail-shoulder-bag-213942-762299_2.jpg",
"brand": "Ferragamo",
"percentOff" : 0.4
},
{
"id": "6",
"handbagName": "Peekaboo Iseeu Mini Leather Bag",
"color": ["Acciaio","Palladio","Gray"],
"cost": 768.00,
"category": "Shoulder Bag",
"gender": false,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/f/e/fendi-peekaboo-iseeu-mini-leather-bag7va530ark0f0fdy_2.jpg",
"brand": "Fendi",
"percentOff": 0.37
},
{
"id": "7",
"handbagName": "Olympia Leather Leather Crossbody Card Case",
"color": ["Light Sesame"],
"cost": 278.00,
"category":"Card Case",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/b/u/burberry-olympia-leather-leather-crossbody-card-case8040739_3.jpg",
"brand":"Burberry",
"percentOff" :0.47
},
{
"id": "8",
"handbagName": "Black Folded Business Card Holder",
"color": ["Black"],
"cost": 229.00,
"category":"Card Holder",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/b/v/bvlgari-black-folded-business-card-holder-293552_2.jpg",
"brand": "Bvlgari",
"percentOff" :0.38
},
{
"id": "9",
"handbagName": "Small Empire Leather Wallet",
"color": ["Beige"],
"cost": 49.89,
"category":"Card Case",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/m/i/michael-kors-small-empire-leather-wallet32s3g8ed0l222_2.jpg",
"brand": "Michael Kors",
"percentOff" : 0.62
},
{
"id": "10",
"handbagName": "Moments Sterling Silver Open Bangle, Size Small",
"color": ["Brown", "Acorn"],
"cost": 80.98,
"category":"Wallets",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/m/i/michael-kors-ladies-signature-logo-carmen-medium-envelopetrifold-wallet-brownacorn-32s1gnme6b-252.jpg",
"brand": "Michael Kors",
"percentOff" : 0.55
},
{
"id": "11",
"handbagName": "Peekaboo Leather Card Case Pouch",
"color": ["Edamame"],
"cost": 298.99,
"category":"Card Case",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/f/e/fendi-peekaboo-leather-card-case-pouch-8ap161a91bf1l1c.jpg",
"brand": "Fendi",
"percentOff" : 0.35
},
{
"id": "12",
"handbagName": "Logo Series Small Leather Tote",
"color": ["White"],
"cost": 1560.00,
"category":"Tote Bags",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/b/v/bvlgari-logo-series-small-leather-tote-291959_3.jpg",
"brand": "Bvlgari",
"percentOff" : 0.4
},
{
"id": "13",
"handbagName": "First Sight Flap Shoulder Bag",
"color": ["Blue", "Light Blue"],
"cost": 1748.98,
"category": "Shoulder Bag",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/f/e/fendi-first-sight-flap-shoulder-bag-8bs072anx2f1l1k_3.jpg",
"brand": "Fendi",
"percentOff" : 0.37
},
{
"id": "14",
"handbagName": "Serpenti Forever Compact Leather Wallet",
"color": ["Light Blue", "Cyan"],
"cost": 444.99,
"category":"Wallets",
"gender": true,
"uri":
"https://cdn2.jomashop.com/media/catalog/product/cache/fc2ff48f80400416c47c3
6b80c0a3202/a/m/Burberry-amethyst-tassel-bolo-bracelet-in-rose-platedsterling-silver-jms003978.jpg",
"brand": "Bvlgari",
"percentOff" : 0.4
}
]
