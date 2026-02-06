import AdvancedFilters from '../../components/AdvancedFilters/AdvancedFilters'
import FiltersBar from '../../components/FiltersBar/FiltersBar'
import Hero from '../../components/Hero/Hero'
import MenuGrid from '../../components/MenuGrid/MenuGrid'

export default function Home() {
  return (
    <>
      <Hero />
      <FiltersBar />
      <AdvancedFilters />
      <MenuGrid />
    </>
  )
}
