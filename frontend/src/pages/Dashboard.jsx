import { useEffect, useState } from 'react'
import { useNavigate }         from 'react-router-dom'
import API                     from '../api/axios.js'
import StatCard                from '../components/StatCard.jsx'
import ExperimentTable         from '../components/ExperimentTable.jsx'
import ExperimentForm          from '../components/ExperimentForm.jsx'
import Toast                   from '../components/Toast.jsx'

export default function Dashboard() {
  const navigate = useNavigate()
  const user_id  = localStorage.getItem('user_id')
  const name     = localStorage.getItem('name')

  const [experiments, setExperiments] = useState([])
  const [best,        setBest]        = useState(null)
  const [worst,       setWorst]       = useState(null)
  const [loading,     setLoading]     = useState(true)
  const [deletingId,  setDeletingId]  = useState(null)
  const [toast,       setToast]       = useState({ message: '', type: 'info' })

  useEffect(() => {
    if (!user_id) { navigate('/login'); return }
    fetchAll()
  }, [])

  async function fetchAll() {
    setLoading(true)
    try {
      // Fire all 3 requests at the same time
      const [expRes, bestRes, worstRes] = await Promise.allSettled([
        API.get(`/experiments/${user_id}`),
        API.get(`/experiments/best/${user_id}`),
        API.get(`/experiments/worst/${user_id}`),
      ])

      if (expRes.status   === 'fulfilled')
        setExperiments(expRes.value.data.experiments)

      if (bestRes.status  === 'fulfilled')
        setBest(bestRes.value.data.best_experiment)

      if (worstRes.status === 'fulfilled')
        setWorst(worstRes.value.data.worst_experiment)

    } catch (err) {
      console.error('Failed to fetch dashboard data:', err)
    } finally {
      setLoading(false)
    }
  }

  function handleLogout() {
    localStorage.removeItem('user_id')
    localStorage.removeItem('name')
    navigate('/login')
  }

  async function handleDelete(exp) {
    if (!exp?.experiment_id) return
    const confirmed = window.confirm('Are you sure you want to delete this experiment?')
    if (!confirmed) return

    setDeletingId(exp.experiment_id)
    setToast({ message: '', type: 'info' })

    // optimistic update
    const prev = experiments
    setExperiments(prev.filter(e => e.experiment_id !== exp.experiment_id))

    try {
      await API.delete(`/experiments/${exp.experiment_id}`)
      setToast({ message: 'Experiment deleted.', type: 'success' })
      fetchAll()
    } catch (err) {
      setExperiments(prev) // rollback
      setToast({ message: err.response?.data?.error || 'Failed to delete experiment.', type: 'error' })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'info' })}
      />

      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4
                      flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center
                          justify-center font-bold text-sm">
            ET
          </div>
          <span className="font-semibold text-white">Experiment Tracker</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400">
            Hello, <span className="text-white font-medium">{name}</span>
          </span>
          <button onClick={handleLogout}
            className="text-sm bg-gray-800 hover:bg-gray-700 border border-gray-700
                       px-4 py-1.5 rounded-lg transition">
            Logout
          </button>
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">
            Manage and analyse your ML experiments
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <StatCard title="Best Experiment"  experiment={best}  color="green" />
          <StatCard title="Worst Experiment" experiment={worst} color="red"   />
        </div>

        {/* Add experiment form */}
        <ExperimentForm user_id={user_id} onSuccess={fetchAll} />

        {/* Experiments table */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">All Experiments</h2>
            <span className="text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full">
              {experiments.length} total
            </span>
          </div>

          {loading
            ? <p className="text-gray-500 text-sm text-center py-10">Loading...</p>
            : <ExperimentTable experiments={experiments} onDelete={handleDelete} deletingId={deletingId} />
          }
        </div>

      </main>
    </div>
  )
}