import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/layout/Header.jsx'
import TierList from '../components/tierlist/TierList.jsx'
import EditItemModal from '../components/tierlist/EditItemModal.jsx'
import ShareModal from '../components/tierlist/ShareModal.jsx'
import ListTitleModal from '../components/lists/ListTitleModal.jsx'
import useTierList from '../hooks/useTierList.js'
import NotAvailablePage from './NotAvailablePage.jsx'
import EditTierModal from '../components/tierlist/EditTierModal.jsx'
import PageContainer from '../components/layout/PageContainer.jsx'
import Button from '../components/ui/Button.jsx'
import Spinner from '../components/ui/Spinner.jsx'

function ListEditorContent({ listId }) {
  const tierList = useTierList(listId)
  const [editingItemId, setEditingItemId] = useState(null)
  const [isRenaming, setIsRenaming] = useState(false)
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [editingTierId, setEditingTierId] = useState(null)
  const { addItem, updateItemName, deleteItem, itemsById } = tierList

  if (tierList.status === 'loading') {
    return <main className="flex min-h-screen items-center justify-center"><Spinner /></main>
  }
  if (tierList.status === 'not-found') {
    return <NotAvailablePage linkLabel="Back to my lists" linkTo="/lists" message="This tier list is not available." />
  }
  if (tierList.status === 'error') {
    return <NotAvailablePage linkLabel="Back to my lists" linkTo="/lists" message="Couldn't load this tier list." />
  }

  const list = tierList.list
  const editingTier = tierList.tiers.find((tier) => tier.id === editingTierId) ?? null

  return (
    <>
      <Header />
      <PageContainer>
        <Link className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-gray-600 outline-none transition-colors duration-150 hover:text-gray-950 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2" to="/lists">
          <span aria-hidden="true">&larr;</span> My Lists
        </Link>
        <div className="mb-6 mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-950">{list.title}</h1>
            <Button variant="ghost" size="sm" onClick={() => setIsRenaming(true)}>
              Rename
            </Button>
          </div>
          <Button onClick={() => setIsShareOpen(true)}>
            Share
          </Button>
        </div>
        <TierList
          containers={tierList.containers}
          itemsById={tierList.itemsById}
          onAddItem={addItem}
          onItemClick={setEditingItemId}
          onTierClick={setEditingTierId}
          persistContainers={tierList.persistContainers}
          setContainers={tierList.setContainers}
          tiers={tierList.tiers}
        />
      </PageContainer>
      <EditItemModal
        item={editingItemId ? itemsById[editingItemId] ?? null : null}
        onClose={() => setEditingItemId(null)}
        onDelete={(id) => {
          deleteItem(id)
          setEditingItemId(null)
        }}
        onSave={(id, name) => {
          updateItemName(id, name)
          setEditingItemId(null)
        }}
      />
      {isRenaming ? (
        <ListTitleModal
          initialValue={list.title}
          onClose={() => setIsRenaming(false)}
          onSubmit={(title) => {
            tierList.renameList(title)
            setIsRenaming(false)
          }}
          submitLabel="Save"
          title="Rename list"
        />
      ) : null}
      {isShareOpen ? (
        <ShareModal
          isShared={list.isShared}
          onClose={() => setIsShareOpen(false)}
          onToggle={(next) => tierList.setShared(next)}
          shareId={list.shareId}
        />
      ) : null}
      {editingTier ? (
        <EditTierModal
          tier={editingTier}
          onClose={() => setEditingTierId(null)}
          onSave={(id, updates) => {
            tierList.updateTier(id, updates)
            setEditingTierId(null)
          }}
        />
      ) : null}
    </>
  )
}

function ListEditorPage() {
  const { listId } = useParams()
  return <ListEditorContent key={listId} listId={listId} />
}

export default ListEditorPage