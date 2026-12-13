import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/layout/Header.jsx'
import ListTitleModal from '../components/lists/ListTitleModal.jsx'
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx'
import useLists from '../hooks/useLists.js'
import PageContainer from '../components/layout/PageContainer.jsx'
import Button from '../components/ui/Button.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import ListCard from '../components/lists/ListCard.jsx'

function ListsPage() {
  const navigate = useNavigate()
  const { lists, status, createList, renameList, deleteList } = useLists()
  const [isCreating, setIsCreating] = useState(false)
  const [renamingListId, setRenamingListId] = useState(null)
  const [deletingListId, setDeletingListId] = useState(null)

  const deletingList = lists.find((list) => list.id === deletingListId) ?? null

  return (
    <>
      <Header />
      <PageContainer>
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-950">My Lists</h1>
          <Button onClick={() => setIsCreating(true)}>
            Create list
          </Button>
        </div>

        {status === 'loading' ? (
          <div className="flex min-h-48 items-center justify-center"><Spinner /></div>
        ) : status === 'ready' && lists.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 text-center shadow-sm">
            <p className="mb-5 text-gray-600">No lists yet. Create your first one!</p>
            <Button onClick={() => setIsCreating(true)}>Create list</Button>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {lists.map((list) => (
              <ListCard
                key={list.id}
                list={list}
                onRename={() => setRenamingListId(list.id)}
                onDelete={() => setDeletingListId(list.id)}
              />
            ))}
          </ul>
        )}
      </PageContainer>

      {isCreating ? (
        <ListTitleModal
          initialValue=""
          onClose={() => setIsCreating(false)}
          onSubmit={async (title) => {
            const nextId = await createList(title)
            if (nextId) {
              setIsCreating(false)
              navigate(`/lists/${nextId}`)
            }
          }}
          submitLabel="Create"
          title="Create list"
        />
      ) : null}

      {renamingListId ? (
        <ListTitleModal
          initialValue={lists.find((list) => list.id === renamingListId)?.title ?? ''}
          onClose={() => setRenamingListId(null)}
          onSubmit={(title) => {
            renameList(renamingListId, title)
            setRenamingListId(null)
          }}
          submitLabel="Save"
          title="Rename list"
        />
      ) : null}

      {deletingList ? (
        <ConfirmDialog
          confirmLabel="Delete"
          isOpen={true}
          message={`Are you sure you want to delete "${deletingList.title}"?`}
          onCancel={() => setDeletingListId(null)}
          onConfirm={() => {
            deleteList(deletingList.id)
            setDeletingListId(null)
          }}
          title="Delete list?"
        />
      ) : null}
    </>
  )
}

export default ListsPage