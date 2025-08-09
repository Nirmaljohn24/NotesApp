import NoteForm from '@/components/NoteForm'
import NoteList from '@/components/NoteList'


const Home = () => {
  return (
    <div className='flex items-center justify-center px-4 py-8 bg-gray-50 max-w-screen-sm mx-auto w-full'>
        <div className='w-full'>
            <h1 className='text-2xl font-bold text-center mb-6'>Welcome to Notes App</h1>
            <div className='p-6 bg-white text-center shadow'>
            <NoteForm />
        </div>
        <NoteList/>
        </div>
        
    </div>
  )
}

export default Home