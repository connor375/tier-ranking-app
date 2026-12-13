import { useParams } from 'react-router-dom'
import TierRow from '../components/tierlist/TierRow.jsx'
import useSharedList from '../hooks/useSharedList.js'
import NotAvailablePage from './NotAvailablePage.jsx'
import PageContainer from '../components/layout/PageContainer.jsx'
import Spinner from '../components/ui/Spinner.jsx'

function SharedListPage() {
  const { shareId } = useParams()
  const { status, data: list } = useSharedList(shareId)

  if (status === 'loading') {
    return <main className="flex min-h-screen items-center justify-center"><Spinner /></main>
  }
  if (status === 'error' || !list) {
    return <NotAvailablePage message="This tier list is not available." />
  }

  return (
    <PageContainer>
      <div className="mb-6 rounded-xl border border-gray-200 bg-white px-6 py-5 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight text-gray-950">{list.title}</h1>
        <p className="mt-1 text-sm font-medium text-gray-500">by {list.ownerName}</p>
      </div>
      <section aria-label="Tier rankings" className="overflow-hidden rounded-xl border border-gray-300 bg-white shadow-sm">
        {list.tiers.map((tier) => (
          <TierRow
            key={tier.id}
            color={tier.color}
            items={tier.items}
            name={tier.name}
            readOnly
          />
        ))}
      </section>
    </PageContainer>
  )
}

export default SharedListPage