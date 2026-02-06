type Nutrition = {
  type: string
  amount: string | number
  style: object
}

type Recipe = {
  id: number
  title: string
  preferences: string[]
  mealTypes: string[]
  totalTime: string
  numberOfCalories: string
  numberOfServings: number
  isFavorite: boolean
  imgUrl: string
  ingredients: string[]
  instructions: string[]
  nutritions: Nutrition[]
}

type RecipesContextType = {
  recipes: Recipe[]
  favoriteRecipes: Recipe[]
  searchValue: string
  setSearchValue: React.Dispatch<React.SetStateAction<string>>
  preferences: string[]
  foodTypes: string[]
  setRecipes: React.Dispatch<React.SetStateAction<Recipe[]>>
  filteredRecipes: Recipe[]
  range: number
  setRange: React.Dispatch<React.SetStateAction<number>>
  showAdvancedFilters: boolean
  setShowAdvancedFilters: React.Dispatch<React.SetStateAction<boolean>>
  toggleAdvancedFilters: () => void
  addToFavorites: (id: number) => void
  showFavoriteRecipes: () => void
  showOnlyFavorites: boolean
  setShowOnlyFavorites: React.Dispatch<React.SetStateAction<boolean>>
  clearFilters: () => void
  theme: string
  setTheme: (t: string) => void
  mealType: string | null
  setMealType: React.Dispatch<React.SetStateAction<string>>
  selectedPreferences: string[]
  setSelectedPreferences: React.Dispatch<React.SetStateAction<string[]>>
}

export type { Recipe, RecipesContextType, Nutrition }
