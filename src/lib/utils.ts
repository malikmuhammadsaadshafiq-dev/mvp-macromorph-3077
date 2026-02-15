import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number, decimals = 1): string {
  return num.toFixed(decimals)
}

export function calculateRecipeNutrition(
  ingredients: Array<{ ingredientId: string; amount: number; unit: string }>,
  ingredientsMap: Map<string, any>
) {
  let total = { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  
  ingredients.forEach(item => {
    const ing = ingredientsMap.get(item.ingredientId)
    if (ing) {
      const ratio = item.amount / ing.servingSize
      total.calories += ing.nutrition.calories * ratio
      total.protein += ing.nutrition.protein * ratio
      total.carbs += ing.nutrition.carbs * ratio
      total.fat += ing.nutrition.fat * ratio
      total.fiber += ing.nutrition.fiber * ratio
    }
  })
  
  return total
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15)
}