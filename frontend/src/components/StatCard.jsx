export default function StatCard({ title, experiment, color }) {
  // color is either 'green' (best) or 'red' (worst)
  const accent = color === 'green'
    ? 'border-green-500/30 bg-green-500/5'
    : 'border-red-500/30  bg-red-500/5'

  const badge = color === 'green'
    ? 'bg-green-500/10 text-green-400 border border-green-500/20'
    : 'bg-red-500/10  text-red-400  border border-red-500/20'

  const accuracyColor = color === 'green' ? 'text-green-400' : 'text-red-400'

  if (!experiment) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">{title}</p>
        <p className="text-gray-600 text-sm">No experiments yet.</p>
      </div>
    )
  }

  return (
    <div className={`bg-gray-900 border rounded-2xl p-6 ${accent}`}>

      {/* Title row */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-gray-500 uppercase tracking-widest">{title}</p>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badge}`}>
          #{experiment.experiment_id}
        </span>
      </div>

      {/* Accuracy — big number */}
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-0.5">Accuracy</p>
        <p className={`text-3xl font-bold ${accuracyColor}`}>
          {(experiment.accuracy * 100).toFixed(2)}%
        </p>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <div>
          <p className="text-gray-500 text-xs">Model</p>
          <p className="text-white font-medium">{experiment.model_name}</p>
        </div>
        <div>
          <p className="text-gray-500 text-xs">Dataset</p>
          <p className="text-white font-medium">{experiment.dataset_name}</p>
        </div>
        <div>
          <p className="text-gray-500 text-xs">Loss</p>
          <p className="text-white font-medium">{experiment.loss}</p>
        </div>
        <div>
          <p className="text-gray-500 text-xs">Epochs</p>
          <p className="text-white font-medium">{experiment.epochs}</p>
        </div>
      </div>

    </div>
  )
}