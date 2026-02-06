import React from 'react'
import type { RecipesContextType } from './types'

const Context = React.createContext<RecipesContextType>({
  recipes: [],
  favoriteRecipes: [],
  searchValue: '',
  setSearchValue: () => {},
  preferences: [],
  foodTypes: [],
  setRecipes: () => {},
  filteredRecipes: [],
  range: 1000,
  setRange: () => {},
  showAdvancedFilters: false,
  setShowAdvancedFilters: () => {},
  toggleAdvancedFilters: () => {},
  addToFavorites: () => {},
  showFavoriteRecipes: () => {},
  showOnlyFavorites: false,
  setShowOnlyFavorites: () => {},
  clearFilters: () => {},
  theme: 'dark',
  setTheme: () => {},
  mealType: null,
  setMealType: () => {},
  selectedPreferences: [],
  setSelectedPreferences: () => {},
})
export default Context
