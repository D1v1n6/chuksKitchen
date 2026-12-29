export type CateringPackage = {
    _id: string;
    name: string;
    description: string;
    image: string;
    serves: string;
    items: string[];
    startingPrice: number;
    available: boolean;
  };