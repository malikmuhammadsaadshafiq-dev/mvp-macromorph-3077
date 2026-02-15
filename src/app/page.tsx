'use client'

import { useState, useEffect, useMemo } from 'react'
import { 
  ChefHat, 
  Plus, 
  Search, 
  Settings, 
  BarChart3, 
  BookOpen, 
  Trash2, 
  Download,
  Moon,
  Sun,
  User,
  Target,
  Calendar,
  TrendingUp,
  AlertCircle,
  FileUp,
  Sparkles
} from 'lucide-react'
import { cn, generateId, calculateRecipeNutrition } from '@/lib/utils'
import { askAI } from '@/lib/ai'
import { Toast } from '@/components/Toast'
import { IngredientCard } from '@/components/IngredientCard'
import { RecipeCard } from '@/components/RecipeCard'
import { SubstitutionModal } from '@/components/SubstitutionModal'

const defaultIngredients = [
  { id: '1', name: 'Chicken Breast (skinless)', servingSize: 100, servingUnit: 'g', nutrition: { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 }, allergens: [], category: 'Protein', createdAt: '2024-03-15' },
  { id: '2', name: 'Atlantic Salmon', servingSize: 100, servingUnit: 'g', nutrition: { calories: 208, protein: 20, carbs: 0, fat: 13, fiber: 0 }, allergens: ['Fish'], category: 'Protein', createdAt: '2024-03-14' },
  { id: '3', name: 'Quinoa (cooked)', servingSize: 100, servingUnit: 'g', nutrition: { calories: 120, protein: 4.4, carbs: 21, fat: 1.9, fiber: 2.8 }, allergens: [], category: 'Grain', createdAt: '2024-03-13' },
  { id: '4', name: 'Sweet Potato', servingSize: 100, servingUnit: 'g', nutrition: { calories: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3 }, allergens: [], category: 'Vegetable', createdAt: '2024-03-12' },
  { id: '5', name: 'Avocado', servingSize: 100, servingUnit: 'g', nutrition: { calories: 160, protein: 2, carbs: 8.5, fat: 14.7, fiber: 6.7 }, allergens: [], category: 'Fat', createdAt: '2024-03-11' },
  { id: '6', name: 'Greek Yogurt (non-fat)', servingSize: 100, servingUnit: 'g', nutrition: { calories: 59, protein: 10, carbs: 3.6, fat: 0.4, fiber: 0 }, allergens: ['Dairy'], category: 'Dairy', createdAt: '2024-03-10' },
  { id: '7', name: 'Almonds', servingSize: 100, servingUnit: 'g', nutrition: { calories: 579, protein: 21, carbs: 22, fat: 49, fiber: 12.5 }, allergens: ['Tree Nuts'], category: 'Fat', createdAt: '2024-03-09' },
  { id: '8', name: 'Spinach (raw)', servingSize: 100, servingUnit: 'g', nutrition: { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2 }, allergens: [], category: 'Vegetable', createdAt: '2024-03-08' },
  { id: '9', name: 'Eggs (large)', servingSize: 50, servingUnit: 'g', nutrition: { calories: 72, protein: 6.3, carbs: 0.6, fat: 5, fiber: 0 }, allergens: ['Eggs'], category: 'Protein', createdAt: '2024-03-07' },
  { id: '10', name: 'Olive Oil (extra virgin)', servingSize: 100, servingUnit: 'g', nutrition: { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0 }, allergens: [], category: 'Fat', createdAt: '2024-03-06' },
  { id: '11', name: 'Oats (rolled)', servingSize: 100, servingUnit: 'g', nutrition: { calories: 389, protein: 16.9, carbs: 66, fat: 6.9, fiber: 10.6 }, allergens: ['Gluten'], category: 'Grain', createdAt: '2024-03-05' },
  { id: '12', name: 'Banana', servingSize: 100, servingUnit: 'g', nutrition: { calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fiber: 2.6 }, allergens: [], category: 'Fruit', createdAt: '2024-03-04' },
  { id: '13', name: 'Blueberries', servingSize: 100, servingUnit: 'g', nutrition: { calories: 57, protein: 0.7, carbs: 14.5, fat: 0.3, fiber: 2.4 }, allergens: [], category: 'Fruit', createdAt: '2024-03-03' },
  { id: '14', name: 'Broccoli', servingSize: 100, servingUnit: 'g', nutrition: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6 }, allergens: [], category: 'Vegetable', createdAt: '2024-03-02' },
  { id: '15', name: 'Brown Rice (cooked)', servingSize: 100, servingUnit: 'g', nutrition: { calories: 112, protein: 2.3, carbs: 23.5, fat: 0.9, fiber: 1.8 }, allergens: [], category: 'Grain', createdAt: '2024-03-01' },
]

const defaultRecipes = [
  {
    id: 'r1',
    name: 'Mediterranean Chicken Bowl',
    description: 'Grilled chicken breast served over quinoa with fresh vegetables and olive oil dressing. Perfect for meal prep.',
    ingredients: [
      { ingredientId: '1', amount: 150, unit: 'g' },
      { ingredientId: '3', amount: 80, unit: 'g' },
      { ingredientId: '8', amount: 50, unit: 'g' },
      { ingredientId: '10', amount: 10, unit: 'g' },
    ],
    instructions: ['Grill chicken breast until internal temp reaches 165°F', 'Cook quinoa according to package directions', 'Sauté spinach until wilted', 'Combine in bowl and drizzle with olive oil'],
    tags: ['High Protein', 'Mediterranean', 'Meal Prep'],
    servings: 1,
    prepTime: 25,
    createdAt: '2024-03-15',
  },
  {
    id: 'r2',
    name: 'Salmon & Quinoa Power Plate',
    description: 'Pan-seared salmon with fluffy quinoa and steamed broccoli. Rich in omega-3 fatty acids and complete proteins.',
    ingredients: [
      { ingredientId: '2', amount: 120, unit: 'g' },
      { ingredientId: '3', amount: 100, unit: 'g' },
      { ingredientId: '14', amount: 100, unit: 'g' },
      { ingredientId: '10', amount: 5, unit: 'g' },
    ],
    instructions: ['Season salmon with salt and pepper', 'Pan sear skin-side down for 4 minutes', 'Flip and cook 2 more minutes', 'Steam broccoli for 5 minutes', 'Serve over quinoa'],
    tags: ['Omega-3', 'Gluten Free', 'Paleo'],
    servings: 1,
    prepTime: 20,
    createdAt: '2024-03-14',
  },
  {
    id: 'r3',
    name: 'Greek Yogurt Parfait',
    description: 'Creamy Greek yogurt layered with fresh berries and crunchy almonds for a protein-packed breakfast.',
    ingredients: [
      { ingredientId: '6', amount: 150, unit: 'g' },
      { ingredientId: '13', amount: 50, unit: 'g' },
      { ingredientId: '12', amount: 50, unit: 'g' },
      { ingredientId: '7', amount: 15, unit: 'g' },
    ],
    instructions: ['Layer yogurt in bottom of glass', 'Add half the berries', 'Sprinkle with almonds', 'Repeat layers', 'Serve immediately'],
    tags: ['Breakfast', 'Vegetarian', 'Quick'],
    servings: 1,
    prepTime: 5,
    createdAt: '2024-03-13',
  },
  {
    id: 'r4',
    name: 'Sweet Potato & Egg Breakfast',
    description: 'Roasted sweet potato hash topped with fried eggs. A hearty start to your day with complex carbs and protein.',
    ingredients: [
      { ingredientId: '4', amount: 200, unit: 'g' },
      { ingredientId: '9', amount: 100, unit: 'g' },
      { ingredientId: '10', amount: 5, unit: 'g' },
    ],
    instructions: ['Dice sweet potato into 1/2 inch cubes', 'Roast at 400°F for 20 minutes', 'Fry eggs in olive oil', 'Serve eggs over sweet potato hash'],
    tags: ['Breakfast', 'Whole30', 'Paleo'],
    servings: 1,
    prepTime: 30,
    createdAt: '2024-03-12',
  },
  {
    id: 'r5',
    name: 'Almond Crusted Chicken',
    description: 'Chicken breast coated in ground almonds and baked until golden. A low-carb alternative to breaded chicken.',
    ingredients: [
      { ingredientId: '1', amount: 150, unit: 'g' },
      { ingredientId: '7', amount: 30, unit: 'g' },
      { ingredientId: '9', amount: 25, unit: 'g' },
    ],
    instructions: ['Grind almonds into coarse meal', 'Dip chicken in egg wash', 'Coat with almond meal', 'Bake at 375°F for 25 minutes'],
    tags: ['Low Carb', 'Keto', 'Gluten Free'],
    servings: 1,
    prepTime: 35,
    createdAt: '2024-03-11',
  },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<'recipes' | 'ingredients' | 'dashboard' | 'settings'>('recipes')
  const [ingredients, setIngredients] = useState(defaultIngredients)
  const [recipes, setRecipes] = useState(defaultRecipes)
  const [dailyLog, setDailyLog] = useState<any[]>([])
  const [targets, setTargets] = useState({ calories: 2000, protein: 150, carbs: 200, fat: 65 })
  const [userName, setUserName] = useState('Alex Johnson')
  const [darkMode, setDarkMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error' | 'info'} | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [showAddIngredient, setShowAddIngredient] = useState(false)
  const [showAddRecipe, setShowAddRecipe] = useState(false)
  const [substitutionRecipe, setSubstitutionRecipe] = useState<any>(null)
  const [aiLoading, setAiLoading] = useState(false)
  
  const [newIngredient, setNewIngredient] = useState({
    name: '',
    servingSize: 100,
    servingUnit: 'g',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    allergens: '',
    category: 'Other'
  })
  
  const [newRecipe, setNewRecipe] = useState({
    name: '',
    description: '',
    servings: 1,
    prepTime: 30,
    ingredients: [] as Array<{ingredientId: string, amount: number, unit: string}>,
    instructions: [''],
    tags: ''
  })
  
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    const saved = localStorage.getItem('macromorph-data')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed.ingredients) setIngredients(parsed.ingredients)
        if (parsed.recipes) setRecipes(parsed.recipes)
        if (parsed.dailyLog) setDailyLog(parsed.dailyLog)
        if (parsed.targets) setTargets(parsed.targets)
        if (parsed.userName) setUserName(parsed.userName)
        if (parsed.darkMode) setDarkMode(parsed.darkMode)
      } catch (e) {}
    }
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('macromorph-data', JSON.stringify({
      ingredients,
      recipes,
      dailyLog,
      targets,
      userName,
      darkMode
    }))
  }, [ingredients, recipes, dailyLog, targets, userName, darkMode])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const filteredIngredients = useMemo(() => {
    let filtered = ingredients.filter(i => 
      i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name))
    if (sortBy === 'calories') filtered.sort((a, b) => b.nutrition.calories - a.nutrition.calories)
    if (sortBy === 'protein') filtered.sort((a, b) => b.nutrition.protein - a.nutrition.protein)
    if (sortBy === 'date') filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    return filtered
  }, [ingredients, searchQuery, sortBy])

  const filteredRecipes = useMemo(() => {
    let filtered = recipes.filter(r => 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name))
    if (sortBy === 'date') filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    if (sortBy === 'calories') {
      const map = new Map(ingredients.map(i => [i.id, i]))
      filtered.sort((a, b) => calculateRecipeNutrition(b.ingredients, map).calories - calculateRecipeNutrition(a.ingredients, map).calories)
    }
    return filtered
  }, [recipes, ingredients, searchQuery, sortBy])

  const todayStats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0]
    const todayEntries = dailyLog.filter(entry => entry.date === today)
    const map = new Map(ingredients.map(i => [i.id, i]))
    
    return todayEntries.reduce((acc, entry) => {
      const recipe = recipes.find(r => r.id === entry.recipeId)
      if (recipe) {
        const nutrition = calculateRecipeNutrition(recipe.ingredients, map)
        acc.calories += nutrition.calories * entry.servings
        acc.protein += nutrition.protein * entry.servings
        acc.carbs += nutrition.carbs * entry.servings
        acc.fat += nutrition.fat * entry.servings
      }
      return acc
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 })
  }, [dailyLog, recipes, ingredients])

  const validateIngredient = () => {
    const errors: Record<string, string> = {}
    if (!newIngredient.name.trim()) errors.name = 'Name is required'
    if (newIngredient.servingSize <= 0) errors.servingSize = 'Must be greater than 0'
    if (newIngredient.calories < 0) errors.calories = 'Cannot be negative'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAddIngredient = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateIngredient()) return
    
    const ingredient = {
      id: generateId(),
      name: newIngredient.name,
      servingSize: newIngredient.servingSize,
      servingUnit: newIngredient.servingUnit,
      nutrition: {
        calories: newIngredient.calories,
        protein: newIngredient.protein,
        carbs: newIngredient.carbs,
        fat: newIngredient.fat,
        fiber: newIngredient.fiber
      },
      allergens: newIngredient.allergens.split(',').map(s => s.trim()).filter(Boolean),
      category: newIngredient.category,
      createdAt: new Date().toISOString().split('T')[0]
    }
    
    setIngredients([ingredient, ...ingredients])
    setNewIngredient({
      name: '',
      servingSize: 100,
      servingUnit: 'g',
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      allergens: '',
      category: 'Other'
    })
    setShowAddIngredient(false)
    setToast({ message: 'Ingredient added successfully', type: 'success' })
  }

  const handleDeleteIngredient = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setIngredients(ingredients.filter(i => i.id !== id))
      setDeletingId(null)
      setToast({ message: 'Ingredient deleted', type: 'info' })
    }, 200)
  }

  const handleDeleteRecipe = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setRecipes(recipes.filter(r => r.id !== id))
      setDeletingId(null)
      setToast({ message: 'Recipe deleted', type: 'info' })
    }, 200)
  }

  const handleLogMeal = (recipe: any) => {
    const entry = {
      id: generateId(),
      recipeId: recipe.id,
      servings: 1,
      date: new Date().toISOString().split('T')[0],
      timestamp: Date.now()
    }
    setDailyLog([entry, ...dailyLog])
    setToast({ message: `Logged ${recipe.name}`, type: 'success' })
  }

  const handleSubstitute = (originalId: string, replacementId: string, reason: string) => {
    if (!substitutionRecipe) return
    
    const newRecipe = {
      ...substitutionRecipe,
      id: generateId(),
      name: `${substitutionRecipe.name} (Modified)`,
      description: `${substitutionRecipe.description} [Substitution: ${reason}]`,
      ingredients: substitutionRecipe.ingredients.map((i: any) => 
        i.ingredientId === originalId ? { ...i, ingredientId: replacementId } : i
      ),
      createdAt: new Date().toISOString().split('T')[0]
    }
    
    setRecipes([newRecipe, ...recipes])
    setSubstitutionRecipe(null)
    setToast({ message: 'Recipe variation saved to cookbook', type: 'success' })
  }

  const handleExport = () => {
    const data = JSON.stringify({ ingredients, recipes, dailyLog, targets }, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (evt) => {
      try {
        const data = JSON.parse(evt.target?.result as string)
        if (data.ingredients) setIngredients(data.ingredients)
        if (data.recipes) setRecipes(data.recipes)
        setToast({ message: 'Data imported successfully', type: 'success' })
      } catch {
        setToast({ message: 'Invalid file format', type: 'error' })
      }
    }
    reader.readAsText(file)
  }

  const getAISubstitution = async () => {
    if (!substitutionRecipe) return
    setAiLoading(true)
    try {
      const prompt = `For recipe "${substitutionRecipe.name}": ${substitutionRecipe.description}
      Current ingredients: ${substitutionRecipe.ingredients.map((i: any) => ingredients.find(ing => ing.id === i.ingredientId)?.name).join(', ')}
      Suggest one healthy ingredient swap that reduces calories while maintaining protein. Respond with JSON: {"swapFrom": "ingredient", "swapTo": "ingredient", "reason": "why"}`
      
      const result = await askAI(prompt, 'You are a nutrition expert. Respond only with valid JSON.')
      const match = result.match(/\{[^}]+\}/)
      if (match) {
        const suggestion = JSON.parse(match[0])
        setToast({ message: `AI suggests: Swap ${suggestion.swapFrom} for ${suggestion.swapTo}`, type: 'info' })
      }
    } catch (e) {
      setToast({ message: 'AI suggestion failed', type: 'error' })
    }
    setAiLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-slate-900 flex items-center justify-center">
        <div className="space-y-4 w-64">
          <div className="h-8 bg-gray-200 rounded-lg skeleton" />
          <div className="h-32 bg-gray-200 rounded-xl skeleton" />
          <div className="h-32 bg-gray-200 rounded-xl skeleton" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-slate-900">
      <nav className="fixed top-0 left-0 right-0 h-14 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-700 z-40">
        <div className="max-w-content mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-rose-400 rounded-lg flex items-center justify-center">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900 dark:text-white">MacroMorph</span>
          </div>
          
          <div className="flex items-center gap-1">
            {[
              { id: 'recipes', label: 'Recipes', icon: BookOpen },
              { id: 'ingredients', label: 'Ingredients', icon: Plus },
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  activeTab === tab.id 
                    ? 'text-orange-600 bg-orange-50 dark:bg-orange-900/20 dark:text-orange-400' 
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-700'
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="pt-20 pb-12 px-4">
        <div className="max-w-content mx-auto">
          {activeTab === 'recipes' && (
            <div className="fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Recipe Cookbook</h1>
                  <p className="text-gray-500 dark:text-gray-400">Create and modify recipes with instant nutrition updates</p>
                </div>
                <button
                  onClick={() => setShowAddRecipe(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  <Plus className="w-4 h-4" />
                  New Recipe
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search recipes or tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                >
                  <option value="date">Sort by Date</option>
                  <option value="name">Sort by Name</option>
                  <option value="calories">Sort by Calories</option>
                </select>
              </div>

              {filteredRecipes.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700">
                  <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No recipes found</h3>
                  <p className="text-gray-500 mb-4">Create your first recipe to get started</p>
                  <button
                    onClick={() => setShowAddRecipe(true)}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    Add Recipe
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredRecipes.map((recipe) => (
                    <RecipeCard
                      key={recipe.id}
                      recipe={recipe}
                      ingredientsMap={new Map(ingredients.map(i => [i.id, i]))}
                      onDelete={handleDeleteRecipe}
                      onSubstitute={setSubstitutionRecipe}
                      onLog={handleLogMeal}
                      isDeleting={deletingId === recipe.id}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'ingredients' && (
            <div className="fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ingredient Database</h1>
                  <p className="text-gray-500 dark:text-gray-400">Manage your custom ingredients with complete nutritional profiles</p>
                </div>
                <button
                  onClick={() => setShowAddIngredient(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add Ingredient
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search ingredients..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                >
                  <option value="date">Recently Added</option>
                  <option value="name">Name A-Z</option>
                  <option value="calories">Highest Calories</option>
                  <option value="protein">Highest Protein</option>
                </select>
              </div>

              {filteredIngredients.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700">
                  <Plus className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No ingredients found</h3>
                  <p className="text-gray-500 mb-4">Add your first custom ingredient</p>
                  <button
                    onClick={() => setShowAddIngredient(true)}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    Add Ingredient
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredIngredients.map((ingredient) => (
                    <IngredientCard
                      key={ingredient.id}
                      ingredient={ingredient}
                      onDelete={handleDeleteIngredient}
                      isDeleting={deletingId === ingredient.id}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="fade-in space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Daily Progress</h1>
                <p className="text-gray-500 dark:text-gray-400">Track your macro consumption against fitness targets</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Calories', current: todayStats.calories, target: targets.calories, unit: '', color: 'bg-orange-500' },
                  { label: 'Protein', current: todayStats.protein, target: targets.protein, unit: 'g', color: 'bg-blue-500' },
                  { label: 'Carbs', current: todayStats.carbs, target: targets.carbs, unit: 'g', color: 'bg-yellow-500' },
                  { label: 'Fat', current: todayStats.fat, target: targets.fat, unit: 'g', color: 'bg-red-500' },
                ].map((stat) => {
                  const percent = Math.min(100, (stat.current / stat.target) * 100)
                  return (
                    <div key={stat.label} className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-100 dark:border-slate-700">
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">{stat.label}</div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {Math.round(stat.current)}{stat.unit}
                        <span className="text-sm font-normal text-gray-400"> / {stat.target}{stat.unit}</span>
                      </div>
                      <div className="h-2 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${stat.color} transition-all duration-500`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{Math.round(percent)}% of target</div>
                    </div>
                  )
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-100 dark:border-slate-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-orange-500" />
                    Statistics
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-slate-700">
                      <span className="text-gray-600 dark:text-gray-400">Total Recipes</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{recipes.length}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-slate-700">
                      <span className="text-gray-600 dark:text-gray-400">Custom Ingredients</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{ingredients.length}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-slate-700">
                      <span className="text-gray-600 dark:text-gray-400">Meals Logged Today</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {dailyLog.filter(e => e.date === new Date().toISOString().split('T')[0]).length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600 dark:text-gray-400">Weekly Average Calories</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {Math.round(todayStats.calories)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-100 dark:border-slate-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-orange-500" />
                    Recent Activity
                  </h3>
                  {dailyLog.slice(0, 5).length === 0 ? (
                    <p className="text-gray-500 text-sm">No meals logged yet</p>
                  ) : (
                    <div className="space-y-3">
                      {dailyLog.slice(0, 5).map((entry) => {
                        const recipe = recipes.find(r => r.id === entry.recipeId)
                        return (
                          <div key={entry.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-slate-700 last:border-0">
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white text-sm">{recipe?.name || 'Unknown Recipe'}</div>
                              <div className="text-xs text-gray-500">{entry.date}</div>
                            </div>
                            <span className="text-xs font-medium text-orange-600 bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded">
                              {entry.servings} serving{entry.servings > 1 ? 's' : ''}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="fade-in max-w-2xl">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Settings</h1>
              
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 divide-y divide-gray-100 dark:divide-slate-700">
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 dark:bg-slate-700 rounded-lg">
                      <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Display Name</h3>
                      <p className="text-sm text-gray-500">How you appear in the app</p>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="px-3 py-2 border border-gray-200 dark:border-slate-600 rounded-lg text-right bg-white dark:bg-slate-700 text-gray-900 dark:text-white w-40"
                  />
                </div>

                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 dark:bg-slate-700 rounded-lg">
                      {darkMode ? <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" /> : <Sun className="w-5 h-5 text-gray-600" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Dark Mode</h3>
                      <p className="text-sm text-gray-500">Toggle dark theme</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      'w-12 h-6 rounded-full transition-colors relative',
                      darkMode ? 'bg-orange-500' : 'bg-gray-200'
                    )}
                  >
                    <span className={cn(
                      'absolute top-1 w-4 h-4 bg-white rounded-full transition-transform',
                      darkMode ? 'left-7' : 'left-1'
                    )} />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gray-100 dark:bg-slate-700 rounded-lg">
                      <Target className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Daily Targets</h3>
                      <p className="text-sm text-gray-500">Customize your macro goals</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { key: 'calories', label: 'Calories' },
                      { key: 'protein', label: 'Protein (g)' },
                      { key: 'carbs', label: 'Carbs (g)' },
                      { key: 'fat', label: 'Fat (g)' },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="text-xs text-gray-500 mb-1 block">{field.label}</label>
                        <input
                          type="number"
                          value={targets[field.key as keyof typeof targets]}
                          onChange={(e) => setTargets({ ...targets, [field.key]: Number(e.target.value) })}
                          className="w-full px-3 py-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 dark:bg-slate-700 rounded-lg">
                      <Download className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Export Data</h3>
                      <p className="text-sm text-gray-500">Copy all data to clipboard</p>
                    </div>
                  </div>
                  <button
                    onClick={handleExport}
                    className="px-4 py-2 border border-gray-200 dark:border-slate-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    Export JSON
                  </button>
                </div>

                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 dark:bg-slate-700 rounded-lg">
                      <FileUp className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Import Data</h3>
                      <p className="text-sm text-gray-500">Load from JSON file</p>
                    </div>
                  </div>
                  <label className="px-4 py-2 border border-gray-200 dark:border-slate-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors cursor-pointer">
                    Import
                    <input type="file" accept=".json" onChange={handleImport} className="hidden" />
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {showAddIngredient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Add New Ingredient</h2>
              <button onClick={() => setShowAddIngredient(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                <span className="sr-only">Close</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleAddIngredient} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name *</label>
                <input
                  type="text"
                  value={newIngredient.name}
                  onChange={(e) => setNewIngredient({ ...newIngredient, name: e.target.value })}
                  placeholder="e.g., Organic Quinoa"
                  className={cn(
                    'w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white',
                    formErrors.name ? 'border-red-500' : 'border-gray-200 dark:border-slate-600'
                  )}
                />
                {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Serving Size *</label>
                  <input
                    type="number"
                    value={newIngredient.servingSize}
                    onChange={(e) => setNewIngredient({ ...newIngredient, servingSize: Number(e.target.value) })}
                    className={cn(
                      'w-full px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white',
                      formErrors.servingSize ? 'border-red-500' : 'border-gray-200 dark:border-slate-600'
                    )}
                  />
                  {formErrors.servingSize && <p className="text-red-500 text-xs mt-1">{formErrors.servingSize}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Unit</label>
                  <select
                    value={newIngredient.servingUnit}
                    onChange={(e) => setNewIngredient({ ...newIngredient, servingUnit: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                  >
                    <option value="g">grams (g)</option>
                    <option value="oz">ounces (oz)</option>
                    <option value="cup">cups</option>
                    <option value="tbsp">tablespoons</option>
                    <option value="tsp">teaspoons</option>
                    <option value="ml">milliliters (ml)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nutrition per serving</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key: 'calories', label: 'Calories' },
                    { key: 'protein', label: 'Protein (g)' },
                    { key: 'carbs', label: 'Carbs (g)' },
                    { key: 'fat', label: 'Fat (g)' },
                    { key: 'fiber', label: 'Fiber (g)' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="text-xs text-gray-500 mb-1 block">{field.label}</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newIngredient[field.key as keyof typeof newIngredient]}
                        onChange={(e) => setNewIngredient({ ...newIngredient, [field.key]: Number(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Allergens (comma separated)</label>
                <input
                  type="text"
                  value={newIngredient.allergens}
                  onChange={(e) => setNewIngredient({ ...newIngredient, allergens: e.target.value })}
                  placeholder="e.g., Gluten, Dairy, Nuts"
                  className="w-full px-3 py-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                <select
                  value={newIngredient.category}
                  onChange={(e) => setNewIngredient({ ...newIngredient, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                >
                  <option value="Protein">Protein</option>
                  <option value="Grain">Grain</option>
                  <option value="Vegetable">Vegetable</option>
                  <option value="Fruit">Fruit</option>
                  <option value="Dairy">Dairy</option>
                  <option value="Fat">Fat/Oil</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddIngredient(false)}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-orange-400 to-rose-400 text-white rounded-lg hover:from-orange-500 hover:to-rose-500 transition-all"
                >
                  Add Ingredient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {substitutionRecipe && (
        <SubstitutionModal
          recipe={substitutionRecipe}
          ingredients={ingredients}
          onClose={() => setSubstitutionRecipe(null)}
          onSave={handleSubstitute}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}