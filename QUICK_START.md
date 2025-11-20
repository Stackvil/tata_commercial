# Quick Start Guide

## 🚀 Getting Started

1. **Install Dependencies** (Already done ✅)
   ```bash
   npm install
   ```

2. **Images & Catalogs** (Already copied ✅)
   - Vehicle images: `public/images/tata/`
   - PDF catalogs: `public/catalogs/tata/`

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - Visit: `http://localhost:5173`

## 📁 Project Structure

```
commercial_tata/
├── public/
│   ├── images/tata/          # ✅ Vehicle images (copied)
│   ├── catalogs/tata/        # ✅ PDF catalogs (copied)
│   └── placeholder-vehicle.svg
├── src/
│   ├── components/           # Header, Footer
│   ├── pages/               # Home, Vehicles, VehicleDetail, About, Contact
│   ├── data/                # Vehicle data (30+ Tata vehicles)
│   └── App.tsx
└── package.json
```

## 🌐 Website Pages

1. **Home** (`/`) - Hero section, featured vehicles, categories
2. **Vehicles** (`/vehicles`) - Browse all vehicles with filters
3. **Vehicle Detail** (`/vehicles/:id`) - Detailed vehicle page with specs
4. **About** (`/about`) - Company information and story
5. **Contact** (`/contact`) - Contact form and information

## 🎨 Features

- ✅ **30+ Tata Commercial Vehicles** (Ace, Intra, Yodha, EV series)
- ✅ **Beautiful Modern Design** with Tailwind CSS
- ✅ **Fully Responsive** - Mobile, tablet, desktop
- ✅ **Category Filtering** - Filter by vehicle category
- ✅ **Vehicle Details** - Complete specs, images, features
- ✅ **PDF Catalogs** - Download brochures
- ✅ **Contact Form** - Easy communication
- ✅ **Smooth Animations** - Modern UI transitions

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - TypeScript type checking

## 🎯 Next Steps

1. Start the dev server: `npm run dev`
2. Customize colors in `tailwind.config.js`
3. Update contact information in Footer and Contact page
4. Add your logo (replace the Truck icon)
5. Deploy to production when ready

## 🔧 Customization

### Update Contact Information
- Edit `src/components/Header.tsx`
- Edit `src/components/Footer.tsx`
- Edit `src/pages/Contact.tsx`

### Add/Modify Vehicles
- Edit `src/data/tataVehicles.ts`

### Change Colors
- Edit `tailwind.config.js` → `colors` section

### Change Domain
- Update references to `tatacommercialvehicles.com` throughout the codebase

## 📝 Notes

- All images and catalogs are already copied from the source directory
- The website is ready to use and customize
- No backend required - all data is static
- For production, run `npm run build` and deploy the `dist` folder

---

**Ready to go!** 🎉

