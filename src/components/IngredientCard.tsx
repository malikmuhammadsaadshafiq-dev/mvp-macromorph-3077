'use client'

import { useState } from 'react'
import { Trash2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Ingredient {
  id: string
  name: string
  servingSize: number
  servingUnit: string
  nutrition: {
    calories: number
    protein: number
    carbs: number
    fat: number
    fiber: number
  }
  allergens: string[]
  category: string
}

interface IngredientCardProps {
  ingredient: Ingredient
  onDelete: (id: string) => void
  isDeleting?: boolean
}

export function IngredientCard({ ingredient, onDelete, isDeleting }: IngredientCardProps) {
  const [showConfirm, setShowConfirm] = useState(false)
  
  return (
    <div className={cn(
      'bg-white rounded-xl border border-gray-100 p-4 shadow-sm transition-all duration-200',
      isDeleting && 'opacity-0 scale-95'
    )}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{ingredient.name}</h3>
          <p className="text-sm text-gray-500">
            {ingredient.servingSize}{ingredient.servingUnit} per serving
          </p>
        </div>
        <button
          onClick={() => setShowConfirm(true)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      <div className="grid grid-cols-5 gap-2 text-center mb-3">
        <div className="bg-orange-50 rounded-lg p-2">
          <div className="text-xs text-gray-500">Cal</div>
          <div className="font-semibold text-orange-600">{ingredient.nutrition.calories}</div>
        </div>
        <div className="bg-blue-50 rounded-lg p-2">
          <div className="text-xs text-gray-500">Pro</div>
          <div className="font-semibold text-blue-600">{ingredient.nutrition.protein}g</div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-2">
          <div className="text-xs text-gray-500">Carb</div>
          <div className="font-semibold text-yellow-600">{ingredient.nutrition.carbs}g</div>
        </div>
        <div className="bg-red-50 rounded-lg p-2">
          <div className="text-xs text-gray-500">Fat</div>
          <div className="font-semibold text-red-600">{ingredient.nutrition.fat}g</div>
        </div>
        <div className="bg-green-50 rounded-lg p-2">
          <div className="text-xs text-gray-500">Fib</div>
          <div className="font-semibold text-green-600">{ingredient.nutrition.fiber}g</div>
        </div>
      </div>
      
      {ingredient.allergens.length > 0 && (
        <div className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
          <AlertCircle className="w-3 h-3" />
          <span>Contains: {ingredient.allergens.join(', ')}</span>
        </div>
      )}
      
      {showConfirm && (
        <div className="absolute inset-0 bg-white/95 rounded-xl flex flex-col items-center justify-center gap-3 p-4">
          <p className="text-sm text-gray-700 text-center">Delete this ingredient?</p>
          <div className="flex gap-2">
            <button
              onClick={() => setShowConfirm(false)}
              className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onDelete(ingredient.id)
                setShowConfirm(false)
              }}
              className="px-3 py-1.5 text-sm text-white bg-red-500 hover:bg-red-600 rounded-lg"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}