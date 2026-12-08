import { Navigate, useParams } from 'react-router-dom'
import DetailPageLayout from '../components/DetailPageLayout'
import Seo from '../components/Seo'
import { getWhatWeDoService, whatWeDoServices } from '../data/whatWeDo'

export default function ServiceDetailPage() {
  const { id } = useParams()
  const item = getWhatWeDoService(id)

  if (!item) {
    return <Navigate to="/services" replace />
  }

  const related = whatWeDoServices.filter((entry) => entry.id !== item.id).slice(0, 4)

  return (
    <>
      <Seo
        title={item.title}
        description={item.description}
        path={`/services/${item.id}`}
        image={item.image}
      />
      <DetailPageLayout
        item={item}
        backTo="/services"
        backLabel="Back to What We Do"
        allLabel="All services"
        related={related}
        relatedBasePath="/services"
        relatedLabel="More services"
        overviewTitle="What this service covers"
        highlightsTitle="Key capabilities"
      />
    </>
  )
}
