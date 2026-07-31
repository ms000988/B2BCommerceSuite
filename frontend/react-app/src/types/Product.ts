export interface Product {
  id: number;
  name: string;
  quantity: number;
  description: string;
  price: number;
  stock: number;
  imageUrl?: string;
  selectedSize?: string;
  selectedColor?: string;
  imagesJson?:string;// ["url1","url2"]
  colorsJson?:string; // ["red","blue"]
  sizesJson?:string;  // ["S","M","L"]

  // NEW (frontend-safe optional fields)
  oldPrice?: number;
  rating?: number;
  reviewCount?: number;
  discount?: number;
}
