// ============================================================
// Diamond Service — Local Certified Diamond Inventory
// ============================================================

export interface Diamond {
  id: string;
  shape: 'Round' | 'Oval' | 'Cushion' | 'Princess' | 'Emerald' | 'Pear' | 'Marquise' | 'Radiant' | 'Heart' | string;
  carat: number;
  color: 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | string;
  clarity: 'FL' | 'IF' | 'VVS1' | 'VVS2' | 'VS1' | 'VS2' | 'SI1' | 'SI2' | string;
  cut: 'Excellent' | 'Very Good' | 'Good' | 'Fair' | string;
  price: number;
  certificate: 'GIA' | 'IGI' | 'HRD' | 'GCAL' | string;
  certificateNo: string;
  certificateUrl: string;
  imageUrl: string;
  videoUrl: string;
  polish: 'Excellent' | 'Very Good' | 'Good' | string;
  symmetry: 'Excellent' | 'Very Good' | 'Good' | string;
  fluorescence: 'None' | 'Faint' | 'Medium' | 'Strong' | string;
  depthPercent: number;
  tablePercent: number;
  measLength: number;
  measWidth: number;
  measDepth: number;
  lab: 'Natural' | 'Lab Grown' | string;
  crownAngle?: number;
  pavilionAngle?: number;
  girdleMin?: string;
  girdleMax?: string;
  culet?: string;
  stockNo?: string;
  supplier?: string;
  rapPrice?: number;
  rapnetDiscount?: number;
}

export interface DiamondSearchParams {
  shapes?: string[];
  caratMin?: number;
  caratMax?: number;
  colors?: string[];
  clarities?: string[];
  cuts?: string[];
  priceMin?: number;
  priceMax?: number;
  lab?: string;
  sort?: string;
  page?: number;
  limit?: number;
  q?: string;
  certificates?: string[];
  polishes?: string[];
  symmetries?: string[];
  fluorescences?: string[];
}

// ============================================================
// LOCAL CERTIFIED INVENTORY — 500 deterministic diamonds
// ============================================================
function generateDiamondInventory(): Diamond[] {
  const shapes = [
    'Round', 'Oval', 'Cushion', 'Princess', 'Emerald', 'Pear', 
    'Marquise', 'Radiant', 'Heart', 'Asscher', 'Old Cuts', 'Kite & Shields', 'Triangulars'
  ];
  const colors = ['D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const clarities = ['FL', 'IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'];
  const cuts = ['Excellent', 'Very Good', 'Good'];
  const polishes = ['Excellent', 'Very Good', 'Good'];
  const symmetries = ['Excellent', 'Very Good'];
  const fluorescences = ['None', 'Faint', 'None', 'Medium', 'None', 'Faint'];
  const labs: string[] = ['Natural', 'Natural', 'Natural', 'Lab Grown', 'Coloured', 'Gemstones'];
  const suppliers = ['Lili Diamonds', 'Star Gems', 'Rosy Blue', 'KGK Group', 'Prime Jewels', 'Supreme Gems'];
  const certs: ('GIA' | 'IGI' | 'HRD' | 'GCAL')[] = ['GIA', 'GIA', 'GIA', 'IGI', 'IGI', 'HRD', 'GCAL'];

  const shapeImageUrls: Record<string, string> = {
    Round:          'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80',
    Oval:           'https://images.unsplash.com/photo-1573408301185-9519f94bf6be?w=400&q=80',
    Cushion:        'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&q=80',
    Princess:       'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80',
    Emerald:        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80',
    Pear:           'https://images.unsplash.com/photo-1589674781759-c21c37956a44?w=400&q=80',
    Marquise:       'https://images.unsplash.com/photo-1616671276441-2f2c277b8bf6?w=400&q=80',
    Radiant:        'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&q=80',
    Heart:          'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&q=80',
    Asscher:        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80',
    'Old Cuts':     'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80',
    'Kite & Shields': 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&q=80',
    Triangulars:    'https://images.unsplash.com/photo-1589674781759-c21c37956a44?w=400&q=80',
  };

  const inventory: Diamond[] = [];
  let idCounter = 100000;
  const rng = (seed: number, max: number) => Math.abs(Math.sin(seed * 9301 + 49297) * 233280) % max;

  for (let i = 0; i < 500; i++) {
    const shape = shapes[i % shapes.length];
    const lab = labs[Math.floor(rng(i + 1, labs.length))];

    const caratBase = 0.3 + (rng(i + 2, 100) / 100) * 4.5;
    const carat = parseFloat(caratBase.toFixed(2));

    const colouredColors = ['Fancy Yellow', 'Fancy Pink', 'Fancy Blue', 'Fancy Green', 'Fancy Orange', 'Fancy Purple'];
    const gemColors = ['Royal Blue', 'Pigeon Blood Red', 'Vivid Green', 'Deep Violet', 'Cornflower Blue', 'Teal Green'];

    const color = lab === 'Coloured' 
      ? colouredColors[Math.floor(rng(i + 3, colouredColors.length))] 
      : lab === 'Gemstones'
      ? gemColors[Math.floor(rng(i + 3, gemColors.length))]
      : colors[Math.floor(rng(i + 3, colors.length))];

    const clarity = clarities[Math.floor(rng(i + 4, clarities.length))];
    const cut = cuts[Math.floor(rng(i + 5, cuts.length))];
    const polish = polishes[Math.floor(rng(i + 6, polishes.length))];
    const symmetry = symmetries[Math.floor(rng(i + 7, symmetries.length))];
    const fluorescence = fluorescences[Math.floor(rng(i + 8, fluorescences.length))];
    const certType = lab === 'Natural' ? certs[Math.floor(rng(i + 9, 3))] : certs[3 + Math.floor(rng(i + 10, 3))];
    const supplier = suppliers[Math.floor(rng(i + 11, suppliers.length))];

    const shapeFactor: Record<string, number> = { 
      Round: 1.25, Oval: 1.05, Cushion: 1.0, Princess: 0.95, Emerald: 1.0, 
      Pear: 0.98, Marquise: 0.95, Radiant: 1.02, Heart: 0.92, Asscher: 1.1, 
      'Old Cuts': 1.15, 'Kite & Shields': 0.88, Triangulars: 0.90 
    };
    const shapeMultiplier = shapeFactor[shape] ?? 1.0;
    const labFactor = lab === 'Lab Grown' ? 0.3 : lab === 'Coloured' ? 1.5 : lab === 'Gemstones' ? 0.75 : 1.0;
    const colorFactor = 1.0 - (colors.indexOf(color) * 0.055);
    const clarityFactor = 1.0 - (clarities.indexOf(clarity) * 0.065);
    const cutFactor = 1.0 - (cuts.indexOf(cut) * 0.07);
    const basePrice = 3200;
    const calculatedPrice = basePrice * Math.pow(carat, 1.8) * shapeMultiplier * labFactor * colorFactor * clarityFactor * cutFactor;
    const price = Math.round(Math.max(calculatedPrice, 399) / 10) * 10;

    const certNo = `${100000000 + Math.floor(rng(i + 12, 899999999))}`;
    const certUrl = certType === 'GIA'
      ? `https://www.gia.edu/report-check?reportno=${certNo}`
      : certType === 'IGI'
      ? `https://www.igi.org/reports/verify-your-report?r=${certNo}`
      : `https://www.hrdantwerp.com/en/diamond-research/grading-report?certno=${certNo}`;

    const measLength = parseFloat((5.1 + carat * 1.15 + rng(i + 13, 50) * 0.01).toFixed(2));
    const measWidth = parseFloat((measLength - 0.05 + rng(i + 14, 20) * 0.005).toFixed(2));
    const measDepth = parseFloat((3.0 + carat * 0.7 + rng(i + 15, 30) * 0.01).toFixed(2));

    const depthPercent = parseFloat((58.5 + rng(i + 16, 60) * 0.1).toFixed(1));
    const tablePercent = parseFloat((53.0 + rng(i + 17, 80) * 0.1).toFixed(1));
    const crownAngle = parseFloat((33.0 + rng(i + 18, 40) * 0.1).toFixed(1));
    const pavilionAngle = parseFloat((40.6 + rng(i + 19, 20) * 0.05).toFixed(1));

    const girdleOptions = ['Thin', 'Medium', 'Slightly Thick', 'Thick'];
    const girdleMin = girdleOptions[Math.floor(rng(i + 20, 3))];
    const girdleMax = girdleOptions[Math.floor(rng(i + 20, 3) + 1) % 4];
    const culetOptions = ['None', 'Very Small', 'Small'];
    const culet = culetOptions[Math.floor(rng(i + 21, culetOptions.length))];

    const stockNo = `${supplier.replace(/\s/g, '').substring(0, 3).toUpperCase()}-${certNo.substring(0, 6)}`;
    const rapPrice = parseFloat((price / carat * (1 + rng(i + 22, 50) * 0.003)).toFixed(0));
    const rapnetDiscount = parseFloat((-5 - rng(i + 23, 30)).toFixed(1));

    inventory.push({
      id: `dia-${idCounter}`,
      shape,
      carat,
      color,
      clarity,
      cut,
      price,
      certificate: certType,
      certificateNo: certNo,
      certificateUrl: certUrl,
      imageUrl: shapeImageUrls[shape] || shapeImageUrls['Round'],
      videoUrl: `https://pro360.gemcloud.net/video/?d=${certNo}`,
      polish,
      symmetry,
      fluorescence,
      depthPercent,
      tablePercent,
      measLength,
      measWidth,
      measDepth,
      lab,
      crownAngle,
      pavilionAngle,
      girdleMin,
      girdleMax,
      culet,
      stockNo,
      supplier,
      rapPrice,
      rapnetDiscount,
    });

    idCounter++;
  }

  return inventory;
}

const localDiamondInventory = generateDiamondInventory();

// ============================================================
// DIAMOND SERVICE CLASS
// ============================================================
export class DiamondService {
  /**
   * Search and filter diamonds locally with sorting and pagination
   */
  public static async search(params: DiamondSearchParams): Promise<{ diamonds: Diamond[]; total: number }> {
    let results = [...localDiamondInventory];

    if (params.q) {
      const q = params.q.toLowerCase().trim();
      results = results.filter(d => 
        d.id.toLowerCase().includes(q) || 
        d.certificateNo.includes(q) || 
        d.shape.toLowerCase().includes(q) ||
        (d.stockNo && d.stockNo.toLowerCase().includes(q))
      );
    }

    if (params.shapes?.length) {
      const lower = params.shapes.map(s => s.toLowerCase());
      results = results.filter(d => lower.includes(d.shape.toLowerCase()));
    }
    if (params.colors?.length) results = results.filter(d => params.colors!.includes(d.color));
    if (params.clarities?.length) results = results.filter(d => params.clarities!.includes(d.clarity));
    if (params.cuts?.length) results = results.filter(d => params.cuts!.includes(d.cut));
    if (params.certificates?.length) {
      const certsLower = params.certificates.map(c => c.toLowerCase());
      results = results.filter(d => certsLower.includes(d.certificate.toLowerCase()));
    }
    if (params.polishes?.length) {
      const polishesLower = params.polishes.map(p => p.toLowerCase());
      results = results.filter(d => polishesLower.includes(d.polish.toLowerCase()));
    }
    if (params.symmetries?.length) {
      const symsLower = params.symmetries.map(s => s.toLowerCase());
      results = results.filter(d => symsLower.includes(d.symmetry.toLowerCase()));
    }
    if (params.fluorescences?.length) {
      const fluorLower = params.fluorescences.map(f => f.toLowerCase());
      results = results.filter(d => fluorLower.includes(d.fluorescence.toLowerCase()));
    }
    if (params.caratMin !== undefined) results = results.filter(d => d.carat >= params.caratMin!);
    if (params.caratMax !== undefined) results = results.filter(d => d.carat <= params.caratMax!);
    if (params.priceMin !== undefined) results = results.filter(d => d.price >= params.priceMin!);
    if (params.priceMax !== undefined) results = results.filter(d => d.price <= params.priceMax!);
    if (params.lab) results = results.filter(d => d.lab.toLowerCase() === params.lab!.toLowerCase());

    switch (params.sort) {
      case 'price_asc':   results.sort((a, b) => a.price - b.price); break;
      case 'price_desc':  results.sort((a, b) => b.price - a.price); break;
      case 'carat_desc':  results.sort((a, b) => b.carat - a.carat); break;
      case 'carat_asc':   results.sort((a, b) => a.carat - b.carat); break;
      default: break;
    }

    const total = results.length;
    const page = params.page || 1;
    const limit = params.limit || 12;
    const paginated = results.slice((page - 1) * limit, (page - 1) * limit + limit);

    return { diamonds: paginated, total };
  }

  /**
   * Get single diamond by ID
   */
  public static async getById(id: string): Promise<Diamond | null> {
    if (!id) return null;
    return localDiamondInventory.find(d => d.id === id) || null;
  }

  /**
   * Get active catalog provider name
   */
  public static getProviderName(): string {
    return 'Comprar Más Certified Diamond Vault';
  }

  /**
   * Status check
   */
  public static isLive(): boolean {
    return true;
  }
}
