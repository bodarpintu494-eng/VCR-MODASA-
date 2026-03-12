export interface CarData {
  id: string;
  name: string;
  brand: string;
  price: number;
  images: string[];
  specs: {
    fuel: string;
    seats: number;
    transmission: string;
    type: string;
  };
  description: string;
}

export interface SiteSettings {
  whatsappNumber: string;
  address: string;
  email: string;
  businessName: string;
  instagramUrl: string;
  facebookUrl: string;
}
