# Great Indian Restaurant

A responsive restaurant website built with React, Vite, Tailwind CSS and JavaScript.

## Features
- Responsive landing page, navigation, story and contact sections
- 40 menu dishes: 20 North Indian + 20 South Indian
- Dish images, descriptions, vegetarian/non-vegetarian labels and INR prices
- Menu category filters and live search
- Shopping cart with quantity controls and subtotal
- WhatsApp order handoff
- Contact form front-end interaction

## Run locally
1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown by Vite, usually `http://localhost:5173`.

## Before publishing
The contact details and WhatsApp number in this demo are placeholders. Update them in `src/App.jsx`:
- Phone: `+91 98765 43210`
- WhatsApp URL: `https://wa.me/919876543210`
- Email: `hello@greatindianrestaurant.com`
- Address and opening hours in the Contact section

The contact form currently displays a front-end confirmation only. Connect it to a backend (for example, a Django REST API) or a form service to receive messages. Menu images use remote Unsplash image URLs and need an internet connection.
