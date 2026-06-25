import { withTransaction } from '../db/transaction';
import * as productRepository from '../repositories/product.repository';
import { InsufficientStockError, NotFoundError } from '../errors';
import type { Product } from '../types/product';
import type {
  AdjustStockInput,
  CreateProductInput,
  UpdateProductInput,
} from '../validators/product.validators';

/**
 * Product business logic. Services orchestrate repositories, enforce business
 * rules, and throw typed AppErrors; they never touch SQLite or format HTTP.
 */

export function createProduct(input: CreateProductInput): Product {
  return productRepository.create(input);
}

export function getProductById(id: number): Product {
  const product = productRepository.findById(id);
  if (!product) {
    throw new NotFoundError(`Product ${id} not found`);
  }
  return product;
}

export function listProducts(): Product[] {
  return productRepository.findAll();
}

export function searchProducts(query: string): Product[] {
  return productRepository.search(query);
}

export function deleteProduct(id: number): void {
  const deleted = productRepository.deleteById(id);
  if (!deleted) {
    throw new NotFoundError(`Product ${id} not found`);
  }
}

export function updateProduct(id: number, input: UpdateProductInput): Product {
  getProductById(id);
  return productRepository.update(id, input) as Product;
}

export function adjustStock(id: number, input: AdjustStockInput): Product {
  return withTransaction(() => {
    const product = productRepository.findById(id);
    if (!product) {
      throw new NotFoundError(`Product ${id} not found`);
    }

    const newStock = product.stock + input.delta;
    if (newStock < 0) {
      const units = Math.abs(input.delta);
      throw new InsufficientStockError(
        `Cannot remove ${units} unit${units === 1 ? '' : 's'}; only ${product.stock} in stock`,
      );
    }

    return productRepository.update(id, { stock: newStock }) as Product;
  });
}
