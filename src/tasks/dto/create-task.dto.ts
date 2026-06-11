export class CreateTaskDto {
  title: string;
  description?: string;
  sourceLocation?: string;
  destinationLocation?: string;
  weight?: string;
  pricePerKg?: string;
}
