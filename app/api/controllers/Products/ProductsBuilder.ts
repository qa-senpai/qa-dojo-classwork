import { APIRequestContext } from '@playwright/test';
import { CategoriesController } from '../Categories/CategoriesController';
import { IProduct } from './Products';

export class ProductBuilder {
  private product: IProduct = {};

  withTitle(title: string) {
    this.product.title = title;
    return this;
  }

  withPrice(price: number) {
    this.product.price = price;
    return this;
  }

  withCategoryId(id?: number) {
    this.product.categoryId = id;
    return this;
  }

  withImages(images: Array<string>) {
    this.product.images = images;
    return this;
  }

  withDescription(description: string) {
    this.product.description = description;
    return this;
  }

  build() {
    return this.product;
  }
}
