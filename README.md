# Tata Commercial Vehicles Website

A stunning, modern website for selling Tata commercial vehicles. Built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- 🚛 **Comprehensive Vehicle Catalog** - Browse through 30+ Tata commercial vehicles
- 🎨 **Stunning Modern Design** - Beautiful UI with smooth animations and transitions
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🔍 **Advanced Filtering** - Filter vehicles by category (Ace, Intra, Yodha, EV)
- 📄 **Detailed Vehicle Pages** - Complete specifications, images, and brochures
- 📞 **Contact Form** - Easy way to get in touch
- 🌐 **Multiple Pages** - Home, Vehicles, About, Contact, and Vehicle Details

## Technology Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd commercial_tata
```

2. Install dependencies:
```bash
npm install
```

3. Copy vehicle images and catalogs from the source directory:

From `D:\out_projects\sahnitata\public\images\sahni_vehicles\tata`, copy all folders to:
```
public/images/tata/
```

From `D:\out_projects\sahnitata\public\catalouges\tata_catalouges`, copy all folders to:
```
public/catalogs/tata/
```

**Note:** You may need to create these directories first:
```bash
mkdir -p public/images/tata
mkdir -p public/catalogs/tata
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and visit `http://localhost:5173`

## Project Structure

```
commercial_tata/
├── public/
│   ├── images/
│   │   └── tata/          # Vehicle images (copy from source)
│   └── catalogs/
│       └── tata/          # PDF catalogs (copy from source)
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Vehicles.tsx
│   │   ├── VehicleDetail.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   ├── data/
│   │   └── tataVehicles.ts  # Vehicle data
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Vehicle Categories

- **Ace Series** - Compact mini-trucks for urban transportation
- **Intra Series** - Mid-size pickup trucks
- **Yodha Series** - Robust pickup trucks for heavy-duty applications
- **Electric Vehicles** - Sustainable EV options

## Customization

### Updating Vehicle Data

Edit `src/data/tataVehicles.ts` to add, modify, or remove vehicles.

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme.

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add a route in `src/App.tsx`
3. Add navigation link in `src/components/Header.tsx`

## Production Deployment

1. Build the project:
```bash
npm run build
```

2. The `dist` folder contains the production-ready files.

3. Deploy the `dist` folder to your hosting provider (Vercel, Netlify, etc.)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for commercial use.

## Support

For support, email info@tatacommercialvehicles.com or contact us through the website.

---

Built with ❤️ for Tata Commercial Vehicles

