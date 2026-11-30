# CSE310-Picture-Based-Menu

## Student Name(s): 
Zoe Ford, Maisy Earl, Megan Ryan
 
## Brief objective of the project: 
Design and build a picture-based, standalone ordering device that lets nonspeaking customers place complex food orders independently and accurately, while keeping the process efficient and collaborative with staff.

## Why do you think this project will be useful/important to do? 
Communication disability impacts a significant population: over 5 million people in the US are unable to rely on spoken language to communicate (National Institutes of Health, 2026). Despite this, everyday transactions like ordering food are rarely designed with this audience in mind, since they depend almost entirely on spoken interaction. Existing accommodations don't hold up well in this environment. Static picture menus work for a single choice but don't scale to decision trees involving flavor, size, toppings, and other customizations. Full-service kiosks solve that complexity problem, but remove employee-customer interaction entirely and aren't designed with cognitive accessibility, such as cognitive load, or AAC needs in mind. Our community partner, Get Joy, is built around creating a positive, human environment, and a touch-screen kiosk alone doesn't reflect that mission.	
This project aims to fill that gap: supporting complex, independent ordering without removing the human interaction both customers and staff value. A 2026 study found that high-tech AAC led 72% of users to report feeling better able to express their desires and preferences, and 63% to report reduced anxiety and frustration (Augur & Boston College, 2026). This suggests a well-designed ordering aid could meaningfully improve the experience for nonspeaking customers and the employees serving them, not just speed up transactions. Given the size of this population and the lack of tools built for this specific combination of needs, there's a clear and largely unaddressed opportunity here.

## How do you plan to do this project?
The first step in development is to spend time observing nonspeaking high school students ordering at Get Joy and interacting with the staff. This step is crucial to understand their communication needs and apply that to our design. Next, we will begin development of an app that can be run on tablets at the cash register. The app will feature the primary menu sections of drinks, ice cream, and baked goods. Once a category has been selected, the menu items will be displayed in a grid format with images and captions. We will also add customization pop ups for each item in a similar grid-like pattern. Each option that the user selects will be read out loud and have an accompanying image to model existing AAC applications that the customers are familiar with. The payment transaction will be handled through implementing a Square API that interacts with the existing system, so that the user can pay directly through the app with instructions guiding them. We also plan to create an employee interface for updating menu items and availability. After development, we will test the app at Get Joy with actual users and continue to iterate based on their feedback to create the most effective end product.

## What do you hope to have achieved by the end of the class? What might be a longer-term deliverable if you had more time (say 3-8 more months)?  

By the end of class, we hope to have implemented an app or a facet of GetJoy’s app that contains a picture-based ordering system for non-verbal customers. The design of the app will be modular with two main sections, one allowing customers to order from a non-kiosk system and another that allows employees/employers to add new drinks or adjust availability of ingredients. This will tie into a customization process as well, allowing employees to adjust ingredient availability and the customers to adjust their own order to account for their preferences. Furthermore, one of the most important technical aspects of the picture-based ordering system is that it will connect with GetJoy’s POS, Square.

If we had more time, some long-term goals would be to integrate the picture-based ordering system directly into the multi-step beverage recipes, which is what one of the other groups for this community partner is doing. Another goal would be to integrate the system into GetJoy’s website and app, so the customer has the option of ordering ahead, rather than just having the picture-based ordering menu in-person. Another process is an audio guide for each part of the ordering system and subtitles, if the customer desires them. Lastly, it would be neat to add in a section that lets the customer ask for a taste test of an ice-cream at their leisure.

## References
Augur, & Boston College. (2026, June 30). Exploring the benefits of assistive communication. Dynavox Group. https://brandhub.dynavoxgroup.com/asset/e7fd638e-25e1-46f8-b4a6-29260b4b00be/U-S-Health-Economic-Study-English.pdf. 
National Institutes of Health. (2026, January 26). Developing and evaluating evidence-based practice for users of augmentative and alternative communication (AAC). https://grants.nih.gov/funding/find-a-fit-for-your-research/highlighted-topics/34. 

## Payment Notes
As long as the .env is configured with GetJoy's Production credentials and SQUARE_ENV=production, submitting a real credit or debit card will process a live charge, deposit the funds into the restaurant's Square account, and push the paid Pickup order to their Square Dashboard and POS system.   
server.js

Before you run a live test charge, verify these three details so the order doesn't get stuck or fail mid-flight:

1. Access Token Permissions (ORDERS_WRITE and PAYMENTS_WRITE): Your SQUARE_ACCESS_TOKEN must have permission to both create orders and process payments. (If you generated a Personal Access Token from the restaurant's Developer Dashboard, it has full permissions by default; if you used OAuth, verify those two scopes were granted.)

2. Seller Account Payment Activation: The restaurant's Square account must be activated for card processing (bank account linked and identity verified), which is already true if they actively take card payments in-store.

3. POS App Settings for Online/Pickup Orders: For the order to chime on their iPad/register and print a kitchen ticket rather than sitting silently in their dashboard, make sure the restaurant's Square POS app has Accept Online Orders enabled under Settings > Orders and Online / Pickup Orders toggled on under Hardware > Printers.

How to Safely Run Your First Live Verification
- Pick a small item (or ask the store to create a temporary $0.00 or $1.00 test item) and enter your own real credit/debit card (Sandbox test cards like 4532... will decline in Production).

- Submit the order and confirm your app lands on the "Thank you, [Name]! Your order is in." screen.   
index.html

- Verify & Refund: Have the store check their Square POS Orders tab (and kitchen printer) to confirm it arrived, then tap Transactions on their Square POS to issue an immediate full refund to your card.

## .env set up
To set up the .env so that the app runs correctly, have:
SQUARE_ENV=production
SQUARE_ACCESS_TOKEN=[Production Access Token]
SQUARE_APP_ID=[Production App ID]
SQUARE_LOCATION_ID=[Production Location ID]

## Necessary downloads to run payment portion
Square doesn't allow payments through http, which is what localhost is. To run the entire app, you can serve it over https by running (in a separate terminal, as youre running npm start) npx localtunnel --port 3000

You may have to say yes (y) to installing localtunnel after you run this command. Then, just follow what the localtunnel screen says, copying the code and pasting where needed to see the running app. This should allow the card payment option to appear.
