import { Product } from './Products';

export class ProductTypeBuilder {
  private product: Product = {};

  withTitle(title: string): this {
    this.product.title = title;
    return this;
  }

  withPrice(price: number): this {
    this.product.price = price;
    return this;
  }

  withDescription(description: string): this {
    this.product.description = description;
    return this;
  }

  build(): Product {
    return this.product;
  }
}
