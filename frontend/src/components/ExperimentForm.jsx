import { useState } from 'react'
import API          from '../api/axios.js'

// These match the seed data we inserted in Step 2
const MODELS = [
  { id: 1, name: 'ResNet-50' },
  { id: 2, name: 'BERT-Base' },
  { id: 3, name: 'XGBoost-v1' },
]

const DATASETS = [
  { id: 1, name: 'CIFAR-10' },
  { id: 2, name: 'IMDb Reviews' },
  { id: 3, name: 'Tabular Sales' },
]

const EMPTY = {
  model_id: '1', dataset_id: '1',
  accuracy: '', loss: '',
  learning_rate: '', batch_size: '', epochs: ''
}

export default function ExperimentForm({ user_id, onSuccess }) {
  const [form,    setForm]    = useState(EMPTY)
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const [open,    setOpen]    = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await API.post('/experiments/add', {
        user_id:       Number(user_id),
        model_id:      Number(form.model_id),
        dataset_id:    Number(form.dataset_id),
        accuracy:      parseFloat(form.accuracy),
        loss:          parseFloat(form.loss),
        learning_rate: parseFloat(form.learning_rate),
        batch_size:    parseInt(form.batch_size),
        epochs:        parseInt(form.epochs),
      })

      setForm(EMPTY)
      setOpen(false)
      onSuccess()   // tell Dashboard to re-fetch all data

    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add experiment.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mb-8">

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500
                   text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
      >
        <span className="text-lg leading-none">{open ? '×' : '+'}</span>
        {open ? 'Cancel' : 'Add Experiment'}
      </button>

      {/* Collapsible form */}
      {open && (
        <div className="mt-4 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">New Experiment</h2>

          {error && (
            <div className="mb-4 px-4 py-3 bg-red-500/10 border border-red-500/30
                            rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

              {/* Model */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Model</label>
                <select name="model_id" value={form.model_id} onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                             text-white focus:outline-none focus:border-violet-500 transition">
                  {MODELS.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>

              {/* Dataset */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Dataset</label>
                <select name="dataset_id" value={form.dataset_id} onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                             text-white focus:outline-none focus:border-violet-500 transition">
                  {DATASETS.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              {/* Accuracy */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">
                  Accuracy <span className="text-gray-600">(0 – 1)</span>
                </label>
                <input type="number" name="accuracy" value={form.accuracy}
                  onChange={handleChange} placeholder="e.g. 0.9423"
                  step="0.0001" min="0" max="1" required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                             text-white placeholder-gray-600 focus:outline-none
                             focus:border-violet-500 transition" />
              </div>

              {/* Loss */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Loss</label>
                <input type="number" name="loss" value={form.loss}
                  onChange={handleChange} placeholder="e.g. 0.1823"
                  step="0.0001" min="0" required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                             text-white placeholder-gray-600 focus:outline-none
                             focus:border-violet-500 transition" />
              </div>

              {/* Learning Rate */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Learning Rate</label>
                <input type="number" name="learning_rate" value={form.learning_rate}
                  onChange={handleChange} placeholder="e.g. 0.001"
                  step="0.0001" min="0" required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                             text-white placeholder-gray-600 focus:outline-none
                             focus:border-violet-500 transition" />
              </div>

              {/* Batch Size */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Batch Size</label>
                <input type="number" name="batch_size" value={form.batch_size}
                  onChange={handleChange} placeholder="e.g. 32"
                  min="1" required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                             text-white placeholder-gray-600 focus:outline-none
                             focus:border-violet-500 transition" />
              </div>

              {/* Epochs */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Epochs</label>
                <input type="number" name="epochs" value={form.epochs}
                  onChange={handleChange} placeholder="e.g. 10"
                  min="1" required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                             text-white placeholder-gray-600 focus:outline-none
                             focus:border-violet-500 transition" />
              </div>

            </div>

            {/* Submit */}
            <div className="mt-6 flex justify-end">
              <button type="submit" disabled={loading}
                className="bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800
                           disabled:cursor-not-allowed text-white font-semibold
                           px-6 py-2.5 rounded-lg transition">
                {loading ? 'Saving...' : 'Save Experiment'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}