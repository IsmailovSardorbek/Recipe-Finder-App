import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import menu from './data/menu.json'
import type { Recipe } from './types.ts'
import { Navigate, Route, Routes } from 'react-router'
import RecipeInfo from './pages/RecipeInfo/RecipeInfo.tsx'
import Context from './context.ts'
import Home from './pages/Home/Home.tsx'
import PageNotFound from './pages/PageNotFound/PageNotFound.tsx'

function App() {
  const preferences: Array<string> = [
    'Vegan',
    'Vegetarian',
    'Keto',
    'Glutten-Free',
    'Paleo',
  ]

  const foodTypes: Array<string> = ['Breakfast', 'Lunch', 'Dinner', 'Snack']

  const [searchValue, setSearchValue] = useState<string>('')

  const [recipes, setRecipes] = useState<Recipe[]>(menu as Recipe[])

  const [range, setRange] = useState<number>(1000)

  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false)

  const [showOnlyFavorites, setShowOnlyFavorites] = useState<boolean>(false)

  const [theme, setTheme] = useState<string>('dark')

  const [mealType, setMealType] = useState<string>('all')

  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([])

  let favoriteRecipes = recipes.filter((recipe) => recipe.isFavorite)

  const filteredRecipes = (
    showOnlyFavorites ? favoriteRecipes : recipes
  ).filter((recipe) => {
    return (
      recipe.title.toLowerCase().includes(searchValue.toLowerCase()) &&
      Number(recipe.numberOfCalories) <= range &&
      (mealType === 'all' ? recipe : recipe.mealTypes.includes(mealType)) &&
      (selectedPreferences.length === 0
        ? recipe
        : selectedPreferences.some((pref) => recipe.preferences.includes(pref)))
    )
  })

  function toggleAdvancedFilters(): void {
    setShowAdvancedFilters((show) => !show)
  }

  function addToFavorites(id: number): void {
    setRecipes((recipes) => {
      return recipes.map((recipe) =>
        recipe.id === id
          ? { ...recipe, isFavorite: !recipe.isFavorite }
          : recipe,
      )
    })
  }

  function showFavoriteRecipes() {
    setShowOnlyFavorites((prev) => !prev)
  }

  function clearFilters() {
    setSearchValue('')
    setRange(1000)
    setShowOnlyFavorites(false)
    setSelectedPreferences([])
    setMealType('all')
  }

  return (
    <>
      <Context.Provider
        value={{
          searchValue,
          setSearchValue,
          preferences,
          foodTypes,
          recipes,
          setRecipes,
          favoriteRecipes,
          filteredRecipes,
          range,
          setRange,
          showAdvancedFilters,
          setShowAdvancedFilters,
          toggleAdvancedFilters,
          addToFavorites,
          showFavoriteRecipes,
          showOnlyFavorites,
          setShowOnlyFavorites,
          clearFilters,
          theme,
          setTheme,
          mealType,
          setMealType,
          selectedPreferences,
          setSelectedPreferences,
        }}
      >
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/recipe/:id' element={<RecipeInfo />} />
          <Route path='/404' element={<PageNotFound />} />
          <Route path='*' element={<Navigate to='/404' replace />} />
        </Routes>
      </Context.Provider>
    </>
  )
}

export default App
