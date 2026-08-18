// ============================================================
// Catalog Service — Local Fine Jewelry Catalog Store
// ============================================================

import fs from 'fs';
import path from 'path';

export interface CatalogSearchParams {
  category?: string | null;
  search?: string | null;
  metals?: string[];
  shapes?: string[];
  styles?: string[];
  page?: number;
  limit?: number;
  priceMin?: number;
  priceMax?: number;
}

export interface CatalogItem {
  id: string;
  title: string;
  description: string;
  category: string;
  material: string;
  price: number;
  image: string;
  thumbnails: string[];
  rating: number;
  reviewsCount: number;
  specs: string; // JSON string
  care?: string;
}

export interface CatalogListResponse {
  products: CatalogItem[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}

// In-memory cache for catalog queries (5 minutes TTL)
interface CacheEntry {
  data: CatalogListResponse;
  timestamp: number;
}
const cache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 5 * 60 * 1000;

export class CatalogService {
  private static getCache(key: string): CatalogListResponse | null {
    const entry = cache.get(key);
    if (entry && Date.now() - entry.timestamp < CACHE_TTL_MS) {
      return entry.data;
    }
    return null;
  }

  private static setCache(key: string, data: CatalogListResponse): void {
    cache.set(key, { data, timestamp: Date.now() });
  }

  /**
   * Main query function serving jewelry catalog from local database store.
   */
  public static async getProducts(params: CatalogSearchParams): Promise<CatalogListResponse> {
    const cacheKey = JSON.stringify(params);
    const cached = this.getCache(cacheKey);
    if (cached) return cached;

    const result = this.queryLocalDatabase(params);
    this.setCache(cacheKey, result);
    return result;
  }

  /**
   * Fetches detailed data for a single jewelry item.
   */
  public static async getProductById(id: string): Promise<CatalogItem | null> {
    return this.getLocalProductById(id);
  }

  /**
   * Executes search, filters, and pagination locally over the .local_db.json file
   */
  private static queryLocalDatabase(params: CatalogSearchParams): CatalogListResponse {
    try {
      const dbPath = path.join(process.cwd(), '.local_db.json');
      if (!fs.existsSync(dbPath)) {
        return { products: [], totalCount: 0, totalPages: 0, currentPage: 1 };
      }

      const fileData = fs.readFileSync(dbPath, 'utf-8');
      const dbObj = JSON.parse(fileData);
      let items: any[] = dbObj.products || [];

      // Filter by Category
      if (params.category) {
        items = items.filter(item => item.category?.toLowerCase() === params.category?.toLowerCase());
      }

      // Filter by Search Keyword
      if (params.search) {
        const q = params.search.toLowerCase();
        items = items.filter(item => 
          item.title?.toLowerCase().includes(q) || 
          item.description?.toLowerCase().includes(q) ||
          item.material?.toLowerCase().includes(q)
        );
      }

      // Filter by Metals
      if (params.metals && params.metals.length > 0) {
        const selectedMetalsLower = params.metals.map(m => m.toLowerCase());
        items = items.filter(item => {
          const materialLower = item.material?.toLowerCase() || '';
          return selectedMetalsLower.some(metal => materialLower.includes(metal));
        });
      }

      // Filter by Shapes
      if (params.shapes && params.shapes.length > 0) {
        const selectedShapesLower = params.shapes.map(s => s.toLowerCase());
        items = items.filter(item => {
          let shapeMatch = false;
          try {
            const specs = JSON.parse(item.specs || '{}');
            if (specs.shape) shapeMatch = selectedShapesLower.includes(specs.shape.toLowerCase());
          } catch {}
          
          if (!shapeMatch) {
            const titleLower = item.title?.toLowerCase() || '';
            shapeMatch = selectedShapesLower.some(s => titleLower.includes(s));
          }
          return shapeMatch;
        });
      }

      // Filter by Styles
      if (params.styles && params.styles.length > 0) {
        const selectedStylesLower = params.styles.map(s => s.toLowerCase());
        items = items.filter(item => {
          let styleMatch = false;
          try {
            const specs = JSON.parse(item.specs || '{}');
            if (specs.setting) styleMatch = selectedStylesLower.includes(specs.setting.toLowerCase());
          } catch {}
          
          if (!styleMatch) {
            const titleLower = item.title?.toLowerCase() || '';
            styleMatch = selectedStylesLower.some(s => titleLower.includes(s));
          }
          return styleMatch;
        });
      }

      // Filter by Price range
      if (params.priceMin !== undefined) {
        items = items.filter(item => Number(item.price) >= params.priceMin!);
      }
      if (params.priceMax !== undefined) {
        items = items.filter(item => Number(item.price) <= params.priceMax!);
      }

      // Total count before pagination slicing
      const totalCount = items.length;
      const page = params.page || 1;
      const limit = params.limit || 9;
      const totalPages = Math.ceil(totalCount / limit) || 1;

      // Slice page
      const startIdx = (page - 1) * limit;
      const slicedItems = items.slice(startIdx, startIdx + limit);

      // Map items to CatalogItem shape
      const products: CatalogItem[] = slicedItems.map(item => ({
        id: item.id,
        title: item.title,
        description: item.description || '',
        category: item.category,
        material: item.material || '',
        price: Number(item.price),
        image: item.image,
        thumbnails: item.thumbnails || [item.image],
        rating: Number(item.rating || 5),
        reviewsCount: Number(item.reviewsCount || 0),
        specs: item.specs || '{}',
        care: item.care || undefined
      }));

      return {
        products,
        totalCount,
        totalPages,
        currentPage: page
      };

    } catch (e) {
      console.error("[Catalog Service] Local catalog query error:", e);
      return { products: [], totalCount: 0, totalPages: 0, currentPage: 1 };
    }
  }

  /**
   * Fetches single item from local database
   */
  private static getLocalProductById(id: string): CatalogItem | null {
    try {
      const dbPath = path.join(process.cwd(), '.local_db.json');
      if (!fs.existsSync(dbPath)) return null;

      const fileData = fs.readFileSync(dbPath, 'utf-8');
      const dbObj = JSON.parse(fileData);
      const product = (dbObj.products || []).find((p: any) => p.id === id);

      if (!product) return null;

      return {
        id: product.id,
        title: product.title,
        description: product.description || '',
        category: product.category,
        material: product.material || '',
        price: Number(product.price),
        image: product.image,
        thumbnails: product.thumbnails || [product.image],
        rating: Number(product.rating || 5),
        reviewsCount: Number(product.reviewsCount || 0),
        specs: product.specs || '{}',
        care: product.care || undefined
      };
    } catch (e) {
      console.error("[Catalog Service] Local product retrieve error:", e);
      return null;
    }
  }
}
