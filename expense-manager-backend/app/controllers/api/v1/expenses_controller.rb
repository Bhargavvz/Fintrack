# frozen_string_literal: true

module Api
  module V1
    class ExpensesController < ApplicationController
      before_action :set_expense, only: [:show, :update, :destroy, :upload_receipt, :delete_receipt]

      # GET /api/v1/expenses
      def index
        expenses = current_user.expenses
                              .by_category(params[:category])
                              .by_date_range(parse_date(params[:startDate] || params[:start_date]),
                                            parse_date(params[:endDate] || params[:end_date]))
                              .by_amount_range(params[:minAmount] || params[:min_amount],
                                              params[:maxAmount] || params[:max_amount])
                              .search(params[:search])
                              .recent

        # Apply sorting if specified
        if params[:sortBy].present? || params[:sort_by].present?
          sort_field = params[:sortBy] || params[:sort_by]
          sort_order = (params[:sortOrder] || params[:sort_order] || 'desc') == 'asc' ? :asc : :desc
          expenses = expenses.order(sort_field => sort_order)
        end

        paginated_expenses = expenses.page(page_number).per(per_page)

        render json: {
          success: true,
          data: paginated_expenses.map(&:as_json_for_api),
          pagination: pagination_meta(paginated_expenses)
        }
      end

      # GET /api/v1/expenses/:id
      def show
        render_success(
          { expense: @expense.as_json_for_api },
          message: 'Expense retrieved successfully'
        )
      end

      # POST /api/v1/expenses
      def create
        expense = current_user.expenses.new(expense_params)

        if expense.save
          render_success(
            { expense: expense.as_json_for_api },
            status: :created,
            message: 'Expense created successfully'
          )
        else
          render_error(
            'Failed to create expense',
            errors: expense.errors.full_messages
          )
        end
      end

      # PUT /api/v1/expenses/:id
      def update
        if @expense.update(expense_params)
          render_success(
            { expense: @expense.as_json_for_api },
            message: 'Expense updated successfully'
          )
        else
          render_error(
            'Failed to update expense',
            errors: @expense.errors.full_messages
          )
        end
      end

      # DELETE /api/v1/expenses/:id
      def destroy
        @expense.destroy
        render_success(message: 'Expense deleted successfully')
      end

      # POST /api/v1/expenses/:id/receipt
      def upload_receipt
        unless params[:receipt].present?
          render_error('No receipt file provided')
          return
        end

        # For now, we'll store the file path directly
        # In production, you'd use CarrierWave or ActiveStorage
        filename = "receipt_#{@expense.id}_#{Time.current.to_i}#{File.extname(params[:receipt].original_filename)}"
        filepath = Rails.root.join('public', 'uploads', 'receipts', filename)

        FileUtils.mkdir_p(File.dirname(filepath))
        File.open(filepath, 'wb') do |file|
          file.write(params[:receipt].read)
        end

        receipt_url = "/uploads/receipts/#{filename}"
        @expense.update(receipt_url: receipt_url)

        render_success(
          { expense: @expense.as_json_for_api },
          message: 'Receipt uploaded successfully'
        )
      end

      # DELETE /api/v1/expenses/:id/receipt
      def delete_receipt
        if @expense.receipt_url.present?
          # Delete the file
          filepath = Rails.root.join('public', @expense.receipt_url)
          File.delete(filepath) if File.exist?(filepath)

          @expense.update(receipt_url: nil)
          render_success(
            { expense: @expense.as_json_for_api },
            message: 'Receipt deleted successfully'
          )
        else
          render_error('No receipt to delete')
        end
      end

      private

      def set_expense
        @expense = current_user.expenses.find(params[:id])
      end

      def expense_params
        permitted = params.permit(:amount, :description, :category, :date, :notes)
        
        # Handle camelCase params from frontend
        permitted[:amount] ||= params[:amount]
        permitted[:description] ||= params[:description]
        permitted[:category] ||= params[:category]
        permitted[:date] ||= params[:date]
        permitted[:notes] ||= params[:notes]

        permitted
      end

      def parse_date(date_string)
        return nil if date_string.blank?
        Date.parse(date_string)
      rescue ArgumentError
        nil
      end
    end
  end
end
