import React, { useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-hot-toast';
import { Card, Button, Input, Select, Textarea } from '@/components/ui';
import { useExpenseStore } from '@/store';
import { EXPENSE_CATEGORIES, VALIDATION_MESSAGES } from '@/constants';
import { ExpenseFormData } from '@/types';

export const ExpenseFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);

  const {
    isCreating,
    isUpdating,
    getExpense,
    createExpense,
    updateExpense,
  } = useExpenseStore();

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ExpenseFormData>({
    defaultValues: {
      amount: 0,
      description: '',
      category: 'other',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    },
  });

  // Fetch expense if editing
  useEffect(() => {
    if (isEdit && id) {
      getExpense(id).then((expense) => {
        reset({
          amount: expense.amount,
          description: expense.description,
          category: expense.category,
          date: expense.date,
          notes: expense.notes || '',
        });
      });
    }
  }, [isEdit, id, getExpense, reset]);

  // File upload with drag and drop
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        setValue('receipt', acceptedFiles[0]);
        toast.success('Receipt attached');
      }
    },
    [setValue]
  );

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024, // 5MB
  });

  const categoryOptions = Object.entries(EXPENSE_CATEGORIES).map(([key, { label }]) => ({
    value: key,
    label,
  }));

  const onSubmit = async (data: ExpenseFormData) => {
    try {
      if (isEdit && id) {
        await updateExpense(id, data);
        toast.success('Expense updated successfully');
      } else {
        await createExpense(data);
        toast.success('Expense created successfully');
      }
      navigate('/expenses');
    } catch {
      toast.error(isEdit ? 'Failed to update expense' : 'Failed to create expense');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEdit ? 'Edit Expense' : 'Add New Expense'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {isEdit ? 'Update the expense details' : 'Fill in the details to add a new expense'}
          </p>
        </div>
      </div>

      {/* Form */}
      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Amount */}
          <Input
            label="Amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            error={errors.amount?.message}
            leftIcon={<span className="text-gray-500">$</span>}
            {...register('amount', {
              required: VALIDATION_MESSAGES.required,
              min: { value: 0.01, message: VALIDATION_MESSAGES.positiveNumber },
              valueAsNumber: true,
            })}
          />

          {/* Description */}
          <Input
            label="Description"
            type="text"
            placeholder="What was this expense for?"
            error={errors.description?.message}
            {...register('description', {
              required: VALIDATION_MESSAGES.required,
              minLength: { value: 3, message: VALIDATION_MESSAGES.minLength(3) },
            })}
          />

          {/* Category & Date Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Controller
              name="category"
              control={control}
              rules={{ required: VALIDATION_MESSAGES.required }}
              render={({ field }) => (
                <Select
                  label="Category"
                  options={categoryOptions}
                  error={errors.category?.message}
                  {...field}
                />
              )}
            />

            <Input
              label="Date"
              type="date"
              error={errors.date?.message}
              {...register('date', {
                required: VALIDATION_MESSAGES.required,
              })}
            />
          </div>

          {/* Notes */}
          <Textarea
            label="Notes (Optional)"
            placeholder="Add any additional details..."
            rows={3}
            {...register('notes')}
          />

          {/* Receipt Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Receipt (Optional)
            </label>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
              }`}
            >
              <input {...getInputProps()} />
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {isDragActive
                  ? 'Drop the file here...'
                  : 'Drag & drop a receipt, or click to select'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                PNG, JPG, GIF or PDF up to 5MB
              </p>
            </div>
            {acceptedFiles.length > 0 && (
              <p className="mt-2 text-sm text-success-600 dark:text-success-400 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {acceptedFiles[0].name}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => navigate(-1)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              fullWidth
              isLoading={isCreating || isUpdating}
            >
              {isEdit ? 'Update Expense' : 'Add Expense'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
