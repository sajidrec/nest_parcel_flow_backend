export class CreateTaskDto {
  images?: string[];
  title: string;
  description?: string;
  sourceLocation?: {
    latitude: number | null;
    longitude: number | null;
  };
  destinationLocation: {
    latitude: number | null;
    longitude: number | null;
    name: string;
  };
  weight?: string;
  pricePerKg?: string;
}