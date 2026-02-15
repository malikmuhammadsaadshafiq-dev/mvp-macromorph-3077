'use client'

import { useState } from 'react'
import { ChefHat, Clock, Users, Trash2, Scale } from 'lucide-react'
import { cn, calculateRecipeNutrition } from '@/lib/utils'

interface Recipe {
  id: string
  name: string
  description: string
  ingredients: Array<{ ingredientId: string; amount: number; unit: string }>
  instructions: string[]
  tags: string[]
  servings: number
  prepTime: number
  createdAt: string
}

interface RecipeCardProps {
  recipe: Recipe
  ingredientsMap: Map<string, any>
  onDelete: (id: string) => void
  onSubstitute: (recipe: Recipe) => void
  onLog: (recipe: Recipe) => void
  isDeleting?: boolean
}

export function RecipeCard({ recipe, ingredientsMap, onDelete, onSubstitute, onLog, isDeleting }: RecipeCardProps) {
  const [showConfirm, setShowConfirm] = useState(false)
  const nutrition = calculateRecipeNutrition(recipe.ingredients, ingredientsMap)
  const perServing = {
    calories: nutrition.calories / recipe.servings,
    protein: nutrition.protein / recipe.servings,
    carbs: nutrition.carbs / recipe.servings,
    fat: nutrition.fat / recipe.servings,
  }
  
  return (
    <div className={cn(
      'bg-white rounded-xl border border-gray-100 p-5 shadow-sm transition-all duration-200 relative',
      isDeleting && 'opacity-0 scale-95'
    )}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg">{recipe.name}</h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{recipe.description}</p>
        </div>
        <button
          onClick={() => setShowConfirm(true)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors ml-2"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{recipe.prepTime}m</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          <span>{recipe.servings} servings</span>
        </div>
        <div className="flex items-center gap-1">
          <ChefHat className="w-4 h-4" />
          <span>{recipe.ingredients.length} ingredients</span>
        </div>
      </div>
      
      <div className="bg-gray-50 rounded-lg p-3 mb-4">
        <div className="text-xs font-medium text-gray-500 mb-2">Nutrition per serving</div>
        <div className="grid grid-cols-4 gap-2 text-center">
          <div>
            <div className="text-sm font-bold text-gray-900">{Math.round(perServing.calories)}</div>
            <div className="text-xs text-gray-500">cal</div>
          </div>
          <div>
            <div className="text-sm font-bold text-gray-900">{perServing.protein.toFixed(1)}g</div>
            <div className="text-xs text-gray-500">protein</div>
          </div>
          <div>
            <div className="text-sm font-bold text-gray-900">{perServing.carbs.toFixed(1)}g</div>
            <div className="text-xs text-gray-500">carbs</div>
          </div>
          <div>
            <div className="text-sm font-bold text-gray-900">{perServing.fat.toFixed(1)}g</div>
            <div className="text-xs text-gray-500">fat</div>
          </div>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={() => onSubstitute(recipe)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white text-sm font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
        >
          <Scale className="w-4 h-4" />
          Substitute
        </button>
        <button
          onClick={() => onLog(recipe)}
          className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          Log Meal
        </button>
      </div>
      
      {showConfirm && (
        <div className="absolute inset-0 bg-white/98 rounded-xl flex flex-col items-center justify-center gap-3 p-4 z-10">
          <p className="text-sm text-gray-700 text-center font-medium">Delete this recipe?</p>
          <div className="flex gap-2">
            <button
              onClick={() => setShowConfirm(false)}
              className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onDelete(recipe.id)
                setShowConfirm(false)
              }}
              className="px-4 py-2 text-sm text-white bg-red-500 hover:bg-red-600 rounded-lg"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}