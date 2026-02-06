import type { ReactNode } from 'react'
import './recipe-content.css'

type RecipeContentProps = {
  children: ReactNode
}

export default function RecipeContent({ children }: RecipeContentProps) {
  return <div className='recipe-content'>{children}</div>
}
