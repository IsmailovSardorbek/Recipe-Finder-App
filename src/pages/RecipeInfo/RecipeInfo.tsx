import { useContext, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import Context from '../../context'
import './recipe-info.css'
import RecipeCard from '../../components/RecipeCard/RecipeCard'
import type { Recipe } from '../../types'

export default function RecipeInfo() {
  const navigate = useNavigate()
  const { id } = useParams()

  const { filteredRecipes } = useContext(Context)

  const recipe = filteredRecipes.find(
    (recipe: Recipe) => recipe.id === Number(id),
  )

  useEffect(() => {
    if (recipe == undefined) {
      navigate('*', { replace: true })
    }
  }, [id, navigate])

  const recipeBackgroundImage = recipe && recipe.imgUrl + id + '.jpg'

  return (
    recipe && (
      <div className='recipe-info' style={{ width: '100%' }}>
        <div
          className='top'
          style={{ backgroundImage: `url(${recipeBackgroundImage})` }}
        ></div>
        <div className='container'>
          <RecipeCard recipe={recipe} />
        </div>
      </div>
    )
  )
}
