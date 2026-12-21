export type Epoch = '1995' | '2005' | '2015' | '2025';
export type BasemapKey = 'light' | 'topo' | 'satellite';

export interface VariableOption {
  id: string;
  label: string;
  unit: string;
  description: string;
  group: 'Suitability' | 'Vegetation' | 'Climate & Soil' | 'Terrain & Socio';
}

export const MAP_VARIABLES: VariableOption[] = [
  { id: 'phsi_ensemble', label: 'PHSI Ensemble', unit: 'Index (0–1)', description: 'Geometric mean of Random Forest & XGBoost suitability scores.', group: 'Suitability' },
  { id: 'rf', label: 'Random Forest (RF)', unit: 'Index (0–1)', description: 'Random Forest pollinator habitat suitability prediction.', group: 'Suitability' },
  { id: 'xgboost', label: 'XGBoost', unit: 'Index (0–1)', description: 'Gradient boosted decision tree suitability prediction.', group: 'Suitability' },
  { id: 'ndvi', label: 'NDVI', unit: 'Index (-1–1)', description: 'Normalized Difference Vegetation Index (Landsat 5,7,8,9).', group: 'Vegetation' },
  { id: 'ndmi', label: 'NDMI', unit: 'Index (-1–1)', description: 'Normalized Difference Moisture Index.', group: 'Vegetation' },
  { id: 'smi', label: 'SMI', unit: 'Index (0–1)', description: 'Soil Moisture Index across coffee growing zones.', group: 'Vegetation' },
  { id: 'savi', label: 'SAVI', unit: 'Index (-1–1)', description: 'Soil-Adjusted Vegetation Index.', group: 'Vegetation' },
  { id: 'vhi', label: 'VHI', unit: 'Index (0–1)', description: 'Vegetation Health Index tracking drought stress.', group: 'Vegetation' },
  { id: 'tci', label: 'TCI / LST', unit: '°C / Index', description: 'Temperature Condition Index & Land Surface Temperature.', group: 'Climate & Soil' },
  { id: 'pci', label: 'PCI / Rainfall', unit: 'mm / Index', description: 'Precipitation Condition Index derived from CHIRPS.', group: 'Climate & Soil' },
  { id: 'soil', label: 'Soil (SOC & pH)', unit: '% / pH', description: 'Soil Organic Carbon & pH from ISRIC SoilGrids.', group: 'Climate & Soil' },
  { id: 'topo', label: 'Topography', unit: 'Slope/TRI/TWI', description: 'SRTM 30m DEM derivatives (Slope, Aspect, TRI, TWI).', group: 'Terrain & Socio' },
  { id: 'pop', label: 'Population Density', unit: 'pax/km²', description: 'Rasterized Kenya population density & growth rate.', group: 'Terrain & Socio' },
  { id: 'lulc', label: 'LULC', unit: 'Class', description: 'Land Use Land Cover (Forest, Water, Bare, Plantations, Built-up).', group: 'Terrain & Socio' },
  { id: 'plantations', label: 'Filtered Coffee Plantations', unit: 'Ha / %', description: 'Isolated coffee plantation mask across Nyeri County.', group: 'Terrain & Socio' },
];

export const EPOCH_STATS: Record<Epoch, {
  spearman: number;
  plantationHa: string;
  plantationPct: string;
  forestHa: string;
  builtUpHa: string;
  overallAcc: string;
  kappa: string;
}> = {
  '1995': { spearman: 0.9636, plantationHa: '56,471.79', plantationPct: '16.94%', forestHa: '103,029.26', builtUpHa: '53,274.49', overallAcc: '80.91%', kappa: '74.85%' },
  '2005': { spearman: 0.9645, plantationHa: '62,904.13', plantationPct: '19.03%', forestHa: '82,292.17', builtUpHa: '61,219.05', overallAcc: '83.45%', kappa: '79.81%' },
  '2015': { spearman: 0.9696, plantationHa: '66,680.42', plantationPct: '20.79%', forestHa: '83,326.92', builtUpHa: '69,394.76', overallAcc: '83.28%', kappa: '81.05%' },
  '2025': { spearman: 0.9438, plantationHa: '79,955.24', plantationPct: '23.99%', forestHa: '73,894.92', builtUpHa: '98,258.44', overallAcc: '80.34%', kappa: '82.71%' },
};

export const NYERI_ZONES = [
  { name: 'Nyeri Town', lat: -0.4201, lng: 36.9476, baseSuit: 0.42, lulc: 'Built-up / Urban' },
  { name: 'Othaya', lat: -0.5480, lng: 36.9350, baseSuit: 0.78, lulc: 'Coffee Plantations' },
  { name: 'Mukurweini', lat: -0.5620, lng: 37.0510, baseSuit: 0.74, lulc: 'Coffee Plantations' },
  { name: 'Tetu Highlands', lat: -0.4600, lng: 36.8800, baseSuit: 0.85, lulc: 'Coffee / Agroforestry' },
  { name: 'Karimenu / Mathira', lat: -0.4750, lng: 37.1200, baseSuit: 0.72, lulc: 'Plantations / Crop Land' },
  { name: 'Kiganjo', lat: -0.3980, lng: 37.0050, baseSuit: 0.56, lulc: 'Mixed Crop / Built-up' },
  { name: 'Chaka', lat: -0.3450, lng: 37.0020, baseSuit: 0.51, lulc: 'Mixed Agriculture' },
  { name: 'Naro Moru', lat: -0.1650, lng: 37.0180, baseSuit: 0.62, lulc: 'Forest Edge / Crop' },
  { name: 'Aberdare Range Edge', lat: -0.4400, lng: 36.7800, baseSuit: 0.89, lulc: 'Forest Reserve' },
  { name: 'Mt. Kenya Forest Edge', lat: -0.2500, lng: 37.1900, baseSuit: 0.91, lulc: 'Forest Reserve' },
  { name: 'Kiawara / Kieni West', lat: -0.2200, lng: 36.8000, baseSuit: 0.34, lulc: 'Bare Land / Dry Crop' },
  { name: 'Mweiga', lat: -0.3300, lng: 36.9100, baseSuit: 0.64, lulc: 'Plantations / Crop' },
];

export const BASEMAPS: Record<BasemapKey, { name: string; url: string; attribution: string }> = {
  light: {
    name: 'Clean Light',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  },
  topo: {
    name: 'Topographic',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenTopoMap',
  },
  satellite: {
    name: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{x}/{y}',
    attribution: '&copy; Esri',
  },
};

export type ProjectCategory =
  | 'All'
  | 'Land & Engineering Surveying'
  | 'GIS & Remote Sensing'
  | 'GIS Programming'
  | 'Web Design & Development'
  | 'General Coding';

export interface ProjectItem {
  id: number;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  fullDetails: string;
  tags: string[];
  year: string;
  accentColor: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: 'Road Corridor Setting-Out & Traversing',
    category: 'Land & Engineering Surveying',
    description: 'High-precision total station traverse, leveling, and cross-sectioning for urban road design.',
    fullDetails: 'Executed closed-loop traversing using a Leica Total Station, differential leveling along a 4.2 km corridor, and generated CAD profiles and earthwork volume computations for engineering design.',
    tags: ['Total Station', 'GNSS RTK', 'AutoCAD Civil 3D', 'Leveling'],
    year: '2025',
    accentColor: 'from-emerald-50 to-teal-100',
  },
  {
    id: 2,
    title: 'Cadastral Boundary Re-Establishment',
    category: 'Land & Engineering Surveying',
    description: 'RTK GNSS control survey and parcel beacon re-establishment in Central Kenya.',
    fullDetails: 'Established geodetic control points referenced to Arc 1960 UTM Zone 37S, computed beacon coordinates, and compiled mutation forms and Registry Index Map (RIM) updates.',
    tags: ['Arc 1960 UTM 37S', 'RTK GNSS', 'Cadastral', 'QGIS'],
    year: '2024',
    accentColor: 'from-teal-50 to-cyan-100',
  },
  {
    id: 3,
    title: 'Nyeri PHSI & Coffee Production Study',
    category: 'GIS & Remote Sensing',
    description: 'Multi-temporal Landsat analysis (1995–2025) and ML suitability modelling in Nyeri County.',
    fullDetails: 'Processed SRTM 30m DEM, Landsat 5/7/8/9, CHIRPS rainfall, and ISRIC SoilGrids. Built an ensemble of Random Forest (RMSE 0.3160) and XGBoost (PR-AUC 0.0837) correlated with coffee yields (Spearman ρ = 0.944–0.970).',
    tags: ['Landsat', 'Random Forest', 'XGBoost', 'ArcGIS Pro'],
    year: '2025',
    accentColor: 'from-emerald-50 to-green-100',
  },
  {
    id: 4,
    title: 'LULC Change Detection Automation',
    category: 'GIS Programming',
    description: 'Python & Google Earth Engine pipeline for automated supervised classification & accuracy matrices.',
    fullDetails: 'Developed reusable Python scripts using GDAL, Rasterio, and Scikit-learn to automate cloud masking, NDVI/NDMI/SAVI computation, confusion matrices, and Kappa coefficient reporting.',
    tags: ['Python', 'GEE', 'GDAL', 'Scikit-learn'],
    year: '2025',
    accentColor: 'from-slate-50 to-teal-100',
  },
  {
    id: 5,
    title: 'Interactive Web GIS Parcel Explorer',
    category: 'Web Design & Development',
    description: 'Full-stack React, TypeScript, Node.js & Leaflet portal for serving dynamic GeoJSON layers.',
    fullDetails: 'Designed a clean, responsive Web GIS interface consuming a Node.js/Express TypeScript REST API backed by spatial GeoJSON filtering, interactive popups, and basemap switching.',
    tags: ['React', 'TypeScript', 'Node.js', 'Leaflet'],
    year: '2026',
    accentColor: 'from-cyan-50 to-emerald-100',
  },
  {
    id: 6,
    title: 'Spatial Data API & Coordinate Converter',
    category: 'General Coding',
    description: 'TypeScript REST API and CLI utility for batch coordinate transformation (WGS84 ↔ Arc 1960).',
    fullDetails: 'Built a lightweight Node.js + TypeScript service with proj4js integration, input validation, and structured JSON/CSV export endpoints for surveying workflows.',
    tags: ['TypeScript', 'Node.js', 'Express', 'Proj4js'],
    year: '2025',
    accentColor: 'from-slate-100 to-emerald-50',
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  filename: string;
  summary: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Spatial Analysis & Remote Sensing with Earth Observation',
    issuer: 'Institute of Geomatics, GIS & Remote Sensing',
    date: '2025',
    credentialId: 'IGG-RS-2025-1599',
    filename: 'derick_mauwa_rs_certificate.pdf',
    summary: 'Awarded for excellence in multispectral satellite image processing, LULC classification, and environmental modelling.',
  },
  {
    id: 'cert-2',
    title: 'Machine Learning for Geospatial Applications (RF & XGBoost)',
    issuer: 'Geospatial Data Science Academy',
    date: '2025',
    credentialId: 'GDSA-ML-8842',
    filename: 'derick_mauwa_ml_gis_certificate.pdf',
    summary: 'Covers spatial cross-validation, species/habitat suitability modelling, feature importance, and Python workflows.',
  },
  {
    id: 'cert-3',
    title: 'Full-Stack Web Development (React, TypeScript & Node.js)',
    issuer: 'Modern Web Engineering Track',
    date: '2026',
    credentialId: 'MWE-TS-4021',
    filename: 'derick_mauwa_fullstack_certificate.pdf',
    summary: 'Certification in building typed, responsive React applications and scalable Node.js/Express REST APIs.',
  },
  {
    id: 'cert-4',
    title: 'Engineering & Cadastral Surveying Field Competency',
    issuer: 'Department of Geomatics & Geospatial Info',
    date: '2024',
    credentialId: 'DGG-SURV-1190',
    filename: 'derick_mauwa_surveying_certificate.pdf',
    summary: 'Verified field competency in Total Station traversing, GNSS RTK control surveys, and CAD mapping.',
  },
];

export const HERO_SLIDES = [
  {
    id: 'surveying',
    bgClass: 'from-[#0B1120] via-[#0F1E2E] to-[#08131A]',
  },
  {
    id: 'remote-sensing',
    bgClass: 'from-[#061A17] via-[#0B1120] to-[#07202B]',
  },
  {
    id: 'coding',
    bgClass: 'from-[#0B1120] via-[#0F172A] to-[#062426]',
  },
];