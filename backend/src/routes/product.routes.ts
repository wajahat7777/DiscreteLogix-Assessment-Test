import { Router } from 'express';
import * as productController from '../controllers/product.controller';
import { validateRequest } from '../middleware/validateRequest';
import { idParamSchema } from '../validators/common.validators';
import {
  adjustStockSchema,
  createProductSchema,
  updateProductSchema,
} from '../validators/product.validators';

export const productRouter = Router();

productRouter.get('/', productController.listProducts);
productRouter.post('/', validateRequest(createProductSchema), productController.createProduct);
productRouter.post(
  '/:id/adjust-stock',
  validateRequest(idParamSchema, 'params'),
  validateRequest(adjustStockSchema),
  productController.adjustStock,
);
productRouter.get('/:id', validateRequest(idParamSchema, 'params'), productController.getProduct);
productRouter.patch(
  '/:id',
  validateRequest(idParamSchema, 'params'),
  validateRequest(updateProductSchema),
  productController.updateProduct,
);
productRouter.delete(
  '/:id',
  validateRequest(idParamSchema, 'params'),
  productController.deleteProduct,
);

