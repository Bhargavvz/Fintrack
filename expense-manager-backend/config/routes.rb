# frozen_string_literal: true

Rails.application.routes.draw do
  # Health check endpoint
  get 'health', to: proc { [200, {}, ['OK']] }

  namespace :api do
    namespace :v1 do
      # Authentication routes
      namespace :auth do
        post 'login', to: 'sessions#create'
        post 'signup', to: 'registrations#create'
        delete 'logout', to: 'sessions#destroy'
        get 'profile', to: 'profiles#show'
        put 'profile', to: 'profiles#update'
      end

      # User routes
      namespace :user do
        put 'update-budget', to: 'budgets#update'
        put 'update-password', to: 'passwords#update'
      end

      # Expenses CRUD
      resources :expenses do
        member do
          post 'receipt', to: 'expenses#upload_receipt'
          delete 'receipt', to: 'expenses#delete_receipt'
        end
      end

      # Analytics routes
      namespace :analytics do
        get 'today', to: 'today#index'
        get 'weekly', to: 'weekly#index'
        get 'monthly', to: 'monthly#index'
        get 'category', to: 'categories#index'
        get 'trends', to: 'trends#index'
        get 'budget-status', to: 'budget_status#index'
      end
    end
  end

  # Catch-all route for 404
  match '*unmatched', to: proc { [404, { 'Content-Type' => 'application/json' }, ['{"success":false,"message":"Route not found"}']] }, via: :all
end
