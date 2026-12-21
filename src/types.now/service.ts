export interface MappedFoodDrink {
  id: string;
  updatedAt?: string;
  name: string;
  category: string;
  categoryId: string;
  price: string;
  description?: string;
  quantity: number;
  status: string;

  terminal?: string;
}

export interface MappedGameLaundry {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  price: string;
  status: string;
}