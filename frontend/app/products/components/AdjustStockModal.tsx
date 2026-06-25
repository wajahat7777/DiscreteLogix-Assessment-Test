'use client';

import { useEffect, useState } from 'react';
import { productsApi } from '@/api-client/products';
import type { Product } from '@/api-client/types';
import { Button } from '@/components/Button';
import { ErrorMessage } from '@/components/ErrorMessage';
import { FormField } from '@/components/FormField';
import { Input } from '@/components/Input';
import { Modal } from '@/components/Modal';
import { NO_FORM_ERRORS, toFormErrors, type FormErrors } from '@/lib/fieldErrors';

interface AdjustStockModalProps {
  product: Product | null;
  onClose: () => void;
  onAdjusted: () => void;
}

export function AdjustStockModal({ product, onClose, onAdjusted }: AdjustStockModalProps) {
  const [delta, setDelta] = useState('');
  const [reason, setReason] = useState('');
  const [errors, setErrors] = useState<FormErrors>(NO_FORM_ERRORS);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (product) {
      setDelta('');
      setReason('');
      setErrors(NO_FORM_ERRORS);
    }
  }, [product?.id]);

  if (!product) {
    return null;
  }

  const activeProduct = product;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors(NO_FORM_ERRORS);

    try {
      await productsApi.adjustStock(activeProduct.id, {
        delta: Number(delta),
        reason,
      });
      onAdjusted();
      onClose();
    } catch (error) {
      setErrors(toFormErrors(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal isOpen={product !== null} onClose={onClose} title={`Adjust stock — ${activeProduct.name}`}>
      <p className="mb-4 text-sm text-slate-600">
        Current stock: <span className="font-medium text-slate-900">{activeProduct.stock}</span>.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <ErrorMessage message={errors.message} />
        <FormField label="Delta" htmlFor="stock-delta" error={errors.fields.delta}>
          <Input
            id="stock-delta"
            type="number"
            step="1"
            value={delta}
            hasError={Boolean(errors.fields.delta)}
            onChange={(event) => setDelta(event.target.value)}
          />
        </FormField>
        <FormField label="Reason" htmlFor="stock-reason" error={errors.fields.reason}>
          <Input
            id="stock-reason"
            value={reason}
            hasError={Boolean(errors.fields.reason)}
            onChange={(event) => setReason(event.target.value)}
          />
        </FormField>
        <div>
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Adjusting…' : 'Adjust stock'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
