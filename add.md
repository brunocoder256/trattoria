# FEATURE IMPLEMENTATION: TRATTORIA DELLA NONNA MENU & THURSDAY PIZZA NIGHT

I want you to enhance my EXISTING static website for **Trattoria Della Nonna** by introducing a beautiful, professional and fully responsive restaurant menu and promotional section.

IMPORTANT:
- This is an existing website. First inspect the current project structure, framework, styling system and existing pages.
- Do not rebuild the website from scratch.
- Do not remove, overwrite or break existing functionality.
- Follow the existing design language while improving the visual presentation where appropriate.
- Implement the feature directly into the existing project.
- Do not introduce an unnecessary backend, database or authentication system. This is a static website.

## 1. DESIGN DIRECTION

Create a premium Italian restaurant-inspired appearance.

Design characteristics:
- Elegant black, dark charcoal and warm gold colour palette.
- Beautiful typography combining elegant serif headings with clean, readable body text.
- Attractive food cards with subtle shadows and rounded corners.
- Smooth hover effects and subtle animations.
- Excellent spacing and visual hierarchy.
- Professional restaurant-style promotional banners.
- Mobile-first responsive design.

The result should feel like a premium restaurant website, not a basic HTML menu.

## 2. PIZZA MENU SECTION

Create a dedicated section titled:

"Our Pizza Menu"

Subtitle:
"Freshly prepared, deliciously crafted and made with love."

Display the following seven pizzas in attractive individual cards.

### Pizza 1: NYAMA FEAST / MEAT LOVERS
Description:
"Topped with a heavy mix of minced meat, sausage, steak strips and extra cheese."

### Pizza 2: CHICKEN TIKKA
Description:
"Spiced Indian-style chicken pieces with onions and capsicum."

### Pizza 3: BBQ CHICKEN
Description:
"Grilled chicken chunks with smoky barbecue sauce and mozzarella."

### Pizza 4: MEXICAN CHICKEN
Description:
"Spicy chicken mixed with peppers, onions and chilli-infused toppings."

### Pizza 5: SUPER SUPREME
Description:
"A loaded mix of minced beef or chicken, pepperoni, mushrooms, olives and bell peppers."

### Pizza 6: HAWAIIAN
Description:
"Topped with chicken or ham combined with sweet pineapple chunks."

### Pizza 7: VEGETARIAN
Description:
"Loaded with assorted garden vegetables like tomatoes, onions, mushrooms and green peppers."

## 3. PIZZA SIZE AND PRICING

Every pizza must have three available sizes:

- Small: UGX 20,000
- Medium: UGX 28,000
- Large: UGX 35,000

IMPORTANT IMPLEMENTATION:
- Each pizza card must clearly display all three prices.
- Do not create seven different prices for the same sizes.
- Allow customers to select their preferred pizza size.
- Clearly highlight the selected size and its price.
- Include a WhatsApp order button on every pizza card.
- When a customer clicks the WhatsApp button, open WhatsApp with a prefilled message containing the pizza name, selected size and price.
- Make it easy for customers to change their selection before opening WhatsApp.

## 4. SPECIAL PROMOTION: THURSDAY PIZZA NIGHT

This is an important promotional feature. Give it a prominent position on the website.

Create a visually outstanding promotional banner with the heading:

"THURSDAY PIZZA NIGHT"

Main promotional message:

"BUY 1 LARGE PIZZA, GET 1 SMALL PIZZA FREE!"

Supporting information:

"Enjoy your favourite pizza every Thursday at Trattoria Della Nonna."

### Delivery offer

Clearly communicate the following conditions:

A. Customers within Gulu City:
- Enjoy FREE DELIVERY when purchasing pizza during Thursday Pizza Night.

B. Customers outside Gulu City:
- Delivery is available.
- The customer pays an additional delivery charge.

### Promotion presentation

- Use an attractive gold promotional badge.
- Make the FREE SMALL PIZZA message particularly prominent.
- Include an attractive pizza visual.
- Include a "Book Your Thursday Pizza Night" WhatsApp button.
- Ensure the offer is clearly distinguishable from ordinary pizza pricing.

IMPORTANT:
The free small pizza promotion applies when a customer purchases one large pizza. Do not present it as a free pizza with medium or small purchases.

Do not invent additional promotional conditions or delivery prices.

## 5. BUFFET MENU SECTION

Create a separate premium section titled:

"OUR BUFFET MENU"

Subtitle:
"Enjoy a delicious selection of freshly prepared meals."

Price:
UGX 25,000 PER PACK

Display this price prominently.

### Buffet contents

Each buffet pack includes:

1. Roasted Chicken
2. Beef Stew
3. Beans
4. Fruit Salad
5. Vegetable Salad
6. Rice
7. Roasted Irish Potatoes
8. Posho

Present these items using an attractive visual layout with food-related icons or genuine food photographs where available.

Include a prominent WhatsApp button:

"BOOK YOUR BUFFET"

When clicked, open WhatsApp with a prefilled message such as:

"Hello Trattoria Della Nonna, I would like to book your buffet package at UGX 25,000 per pack. Please share more information."

IMPORTANT:
The buffet costs UGX 25,000 per pack. Do not confuse this with pizza pricing.

## 6. USE THE TWO PROVIDED MENU PHOTOGRAPHS

I have supplied two original photographs:

- The first photograph contains the printed buffet menu.
- The second photograph contains the printed pizza menu.

Use these actual supplied photographs as website assets.

First inspect the project to establish where images are stored.

If the supplied files are not already in the project:
- Place them in the appropriate public images/assets directory.
- Give them meaningful filenames, for example:
  public/images/trattoria-buffet-menu.jpg
  public/images/trattoria-pizza-menu.jpg

Use the actual uploaded photographs, not AI-generated replacements.

Image treatment:
- Preserve the original menu content.
- Crop carefully only where necessary.
- Improve brightness, contrast and presentation if possible.
- Use responsive image sizing.
- Avoid stretching or distorting the images.
- Use appropriate alt text.

Place the pizza photograph within the pizza menu section and the buffet photograph within the buffet section.

The photographs should complement the digital menu, not replace the readable text-based menu.

## 7. WHATSAPP BOOKING AND ORDERING INTEGRATION

WhatsApp is the main booking and ordering channel.

Implement:
- A WhatsApp button on every pizza card.
- A WhatsApp booking button in the buffet section.
- A dedicated Thursday Pizza Night booking button.
- A floating WhatsApp icon that remains accessible while scrolling.

Use the official WhatsApp click-to-chat format:

https://wa.me/256YOURNUMBER

IMPORTANT:
Create one central configuration variable for the restaurant's WhatsApp number so that I can replace it easily.

Do not invent the restaurant's phone number.

Every WhatsApp link must generate a relevant prefilled message.

Pizza order example:

"Hello Trattoria Della Nonna, I would like to order a Large Nyama Feast Pizza at UGX 35,000. I am interested in your Thursday Pizza Night offer. Please assist me with my order and delivery."

For other pizza sizes and days, dynamically adjust the message accordingly.

For Thursday orders, include a short reminder that the customer should confirm eligibility for the free small pizza and delivery offer.

Do not automatically promise free delivery outside Gulu City.

## 8. CUSTOMER EXPERIENCE

Make the menu simple to use.

- Customers should easily distinguish pizza, buffet and promotional offers.
- Prices must be visible without having to open another page.
- Buttons must have clear labels.
- All WhatsApp actions must work.
- Make the website look excellent on desktop, tablets and mobile phones.
- Avoid overcrowded layouts.
- Ensure readable text and accessible colour contrast.

If the existing website has a navigation bar, integrate the new sections into it with suitable navigation links such as:
- Pizza Menu
- Thursday Pizza Night
- Buffet Menu

Ensure the navigation works correctly on mobile.

## 9. TECHNICAL REQUIREMENTS

- Reuse the existing framework and dependencies.
- Keep the implementation clean and maintainable.
- Reuse existing components where appropriate.
- Avoid unnecessary dependencies.
- Ensure all image paths resolve correctly.
- Avoid broken links and console errors.
- Maintain good performance and image optimization.
- Ensure the website builds successfully.

## 10. FINAL VERIFICATION

After implementing everything:

1. Inspect all modified files.
2. Confirm that all seven pizzas appear.
3. Confirm all three pizza sizes and prices are correct.
4. Confirm the Thursday promotion is prominently displayed.
5. Confirm the Gulu City free-delivery condition is correctly communicated.
6. Confirm delivery outside Gulu City is chargeable.
7. Confirm the buffet includes all eight listed items.
8. Confirm the buffet price is UGX 25,000 per pack.
9. Confirm both original menu photographs are displayed.
10. Confirm all WhatsApp buttons generate the correct prefilled messages.
11. Test mobile and desktop layouts.
12. Run the appropriate production build command and fix any errors.

Do not just provide instructions or suggestions. Implement the complete feature in my existing website.

When finished, provide a concise summary of the files changed and any configuration value I need to supply, especially the restaurant's WhatsApp number.