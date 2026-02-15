'use client'

import { useState, useEffect } from 'react'
import { X, ArrowRight, Sparkles } from 'lucide-react'
import { askAI } from '@/lib/ai'
import { cn, calculateRecipeNutrition } from '@/lib/utils'

interface SubstitutionModalProps {
  recipe: any
  ingredients: any[]
  onClose: () => void
  onSave: (originalId: string, replacementId: string, reason: string) => void
}

export function SubstitutionModal({ recipe, ingredients, onClose, onSave }: SubstitutionModalProps) {
  const [selectedIngredient, setSelectedIngredient] = useState<string>('')
  const [replacementId, setReplacementId] = useState<string>('')
  const [reason, setReason] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [comparison, setComparison] = useState<any>(null)
  
  const ingredientsMap = new Map(ingredients.map(i => [i.id, i]))
  const originalNutrition = calculateRecipeNutrition(recipe.ingredients, ingredientsMap)
  
  useEffect(() => {
    if (selectedIngredient && replacementId) {
      const original = recipe.ingredients.find((i: any) => i.ingredientId === selectedIngredient)
      const originalIng = ingredientsMap.get(selectedIngredient)
      const replacementIng = ingredientsMap.get(replacementId)
      
      if (original && originalIng && replacementIng) {
        const ratio = original.amount / originalIng.servingSize
        const originalCals = originalIng.nutrition.calories * ratio
        const replacementCals = replacementIng.nutrition.calories * ratio
        
        setComparison({
          original: originalIng,
          replacement: replacementIng,
          diff: {
            calories: replacementCals - originalCals,
            protein: (replacementIng.nutrition.protein - originalIng.nutrition.protein) * ratio,
            carbs: (replacementIng.nutrition.carbs - originalIng.nutrition.carbs) * ratio,
            fat: (replacementIng.nutrition.fat - originalIng.nutrition.fat) * ratio,
          }
        })
      }
    }
  }, [selectedIngredient, replacementId])
  
  const getAISuggestion = async () => {
    if (!selectedIngredient) return
    setAiLoading(true)
    try {
      const original = ingredientsMap.get(selectedIngredient)
      const prompt = `Suggest a healthy substitute for ${original.name} in a recipe called "${recipe.name}". 
        Consider: maintaining similar texture, cooking properties, and nutritional profile.
        Available ingredients: ${ingredients.map(i => i.name).join(', ')}.
        Respond with just the ingredient name and a brief reason (2 sentences max).`
      
      const result = await askAI(prompt, 'You are a nutritionist and chef specializing in healthy recipe substitutions.')
      
      const lines = result.split('\n').filter(l => l.trim())
      const suggestedName = lines[0].replace(/\*/g, '').trim()
      const suggestedReason = lines.slice(1).join(' ').trim() || 'Better nutritional profile for your goals'
      
      const match = ingredients.find(i => i.name.toLowerCase().includes(suggestedName.toLowerCase()) || suggestedName.toLowerCase().includes(i.name.toLowerCase()))
      if (match) {
        setReplacementId(match.id)
        setReason(suggestedReason)
      }
    } catch (e) {
      console.error('AI suggestion failed')
    }
    setAiLoading(false)
  }
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Ingredient Substitution</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select ingredient to replace</label>
            <select
              value={selectedIngredient}
              onChange={(e) => {
                setSelectedIngredient(e.target.value)
                setReplacementId('')
                setComparison(null)
              }}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Choose ingredient...</option>
              {recipe.ingredients.map((item: any) => {
                const ing = ingredientsMap.get(item.ingredientId)
                return ing ? (
                  <option key={item.ingredientId} value={item.ingredientId}>
                    {ing.name} ({item.amount}{item.unit})
                  </option>
                ) : null
              })}
            </select>
          </div>
          
          {selectedIngredient && (
            <div className="flex items-center gap-2">
              <button
                onClick={getAISuggestion}
                disabled={aiLoading}
                className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm font-medium"
              >
                <Sparkles className="w-4 h-4" />
                {aiLoading ? 'Thinking...' : 'Get AI Suggestion'}
              </button>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Replace with</label>
            <select
              value={replacementId}
              onChange={(e) => setReplacementId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Choose replacement...</option>
              {ingredients
                .filter(i => i.id !== selectedIngredient)
                .map(ing => (
                  <option key={ing.id} value={ing.id}>
                    {ing.name} ({ing.nutrition.calories} cal per {ing.servingSize}{ing.servingUnit})
                  </option>
                ))}
            </select>
          </div>
          
          {comparison && (
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Nutritional Impact</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Original</div>
                  <div className="font-medium">{comparison.original.name}</div>
                  <div className="text-sm text-gray-600">{comparison.original.nutrition.calories} cal</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Replacement</div>
                  <div className="font-medium">{comparison.replacement.name}</div>
                  <div className="text-sm text-gray-600">{comparison.replacement.nutrition.calories} cal</div>
                </div>
              </div>
              
              <div className="space-y-2">
                {Object.entries(comparison.diff).map(([key, value]: [string, any]) => (
                  <div key={key} className="flex justify-between items-center text-sm">
                    <span className="capitalize text-gray-600">{key}</span>
                    <span className={cn(
                      'font-medium',
                      value > 0 ? 'text-red-600' : value < 0 ? 'text-green-600' : 'text-gray-900'
                    )}>
                      {value > 0 ? '+' : ''}{value.toFixed(1)}g
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Reason for substitution</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Reducing saturated fat while maintaining protein content..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none h-20"
            />
          </div>
        </div>
        
        <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (selectedIngredient && replacementId) {
                onSave(selectedIngredient, replacementId, reason || 'Personal preference')
              }
            }}
            disabled={!selectedIngredient || !replacementId}
            className="px-4 py-2 bg-gradient-to-r from-orange-400 to-rose-400 text-white rounded-lg hover:from-orange-500 hover:to-rose-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Apply Substitution
          </button>
        </div>
      </div>
    </div>
  )
}