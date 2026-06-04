export interface CustomerPalmImages {
  left: string | null;
  right: string | null;
}

export interface Customer {
  data: {
  id: number;
  customer_id: number;
  name: string;
  email: string | null;
  phone: string | null;

  image: string | null;
  image_url: string;

  role: string; 

  gender: string | null;
  marital_status: string | null;
  date_of_birth: string | null;
  birth_time: string | null;
  birth_place: string | null;

  palm_images: CustomerPalmImages;
  }
}
