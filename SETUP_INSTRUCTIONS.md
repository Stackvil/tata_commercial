# Setup Instructions

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Copy Vehicle Images and Catalogs

You need to copy the Tata vehicle images and catalogs from the source directory to this project.

### Copy Images

**From:**
```
D:\out_projects\sahnitata\public\images\sahni_vehicles\tata
```

**To:**
```
public\images\tata
```

**Command (PowerShell):**
```powershell
# Create directories if they don't exist
New-Item -ItemType Directory -Force -Path "public\images\tata"
New-Item -ItemType Directory -Force -Path "public\catalogs\tata"

# Copy images
Copy-Item -Path "D:\out_projects\sahnitata\public\images\sahni_vehicles\tata\*" -Destination "public\images\tata" -Recurse -Force

# Copy catalogs
Copy-Item -Path "D:\out_projects\sahnitata\public\catalouges\tata_catalouges\*" -Destination "public\catalogs\tata" -Recurse -Force
```

**Or manually:**

1. Create the following directories:
   - `public/images/tata/`
   - `public/catalogs/tata/`

2. Copy all folders from `D:\out_projects\sahnitata\public\images\sahni_vehicles\tata\` to `public\images\tata\`

3. Copy all folders from `D:\out_projects\sahnitata\public\catalouges\tata_catalouges\` to `public\catalogs\tata\`

### Directory Structure After Copying:

```
public/
├── images/
│   └── tata/
│       ├── EV/
│       ├── tata_ace/
│       ├── tata_intra/
│       └── tata_yodha/
└── catalogs/
    └── tata/
        ├── ACE CNG 2.0/
        ├── Ace Diesel/
        ├── Ace EV 1000/
        ├── Ace Gold CNG/
        ├── Ace Gold Diesel/
        ├── Ace Gold Petrol/
        ├── Ace Gold Plus/
        ├── Ace HT+/
        ├── Ace Pro Bi-fuel/
        ├── Ace Pro Petrol/
        ├── Intra V10/
        ├── Intra V20/
        ├── Intra V20 Gold/
        ├── Intra V30 Gold/
        ├── Intra V50 Gold/
        ├── Intra V70 Gold/
        ├── Winger Cargo/
        ├── Yodha 1200/
        ├── Yodha 1700/
        ├── Yodha 2.0/
        ├── Yodha CNG/
        ├── Yodha Crew Cab/
        ├── Yodha Crew Cab 4x2/
        ├── Yodha Crew Cab 4x4/
        ├── Yodha Ex Crew Cab/
        ├── Yodha Ex Single Cab/
        └── Yodha Single Cab/
```

## Step 3: Start Development Server

```bash
npm run dev
```

The website will be available at `http://localhost:5173`

## Step 4: Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Troubleshooting

### Images Not Showing

- Ensure images are copied to the correct path: `public/images/tata/`
- Check that the folder structure matches the paths in `src/data/tataVehicles.ts`
- Verify image file names match (case-sensitive)

### Catalogs Not Loading

- Ensure PDF catalogs are copied to: `public/catalogs/tata/`
- Check that catalog file names match the `catalog` field in vehicle data
- PDF files should be accessible in the browser

### Build Errors

- Run `npm run typecheck` to check for TypeScript errors
- Run `npm run lint` to check for linting errors
- Ensure all dependencies are installed: `npm install`

