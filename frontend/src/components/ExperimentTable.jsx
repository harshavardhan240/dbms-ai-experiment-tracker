export default function ExperimentTable({ experiments, onDelete, deletingId }) {

  if (!experiments || experiments.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600 text-sm">No experiments found.</p>
        <p className="text-gray-700 text-xs mt-1">Add your first experiment using the form above.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">

        {/* Header */}
        <thead>
          <tr className="border-b border-gray-800">
            {['#', 'Model', 'Dataset', 'Accuracy', 'Loss',
              'LR', 'Batch', 'Epochs', 'Date', 'Actions'].map(h => (
              <th key={h}
                  className="pb-3 px-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                {h}
              </th>
            ))}
          </tr>
        </thead>

        {/* Rows */}
        <tbody className="divide-y divide-gray-800/50">
          {experiments.map((exp) => (
            <tr key={exp.experiment_id}
                className="hover:bg-gray-800/30 transition">

              <td className="py-3 px-3 text-gray-500 font-mono text-xs">
                {exp.experiment_id}
              </td>

              <td className="py-3 px-3">
                <p className="text-white font-medium">{exp.model_name}</p>
                <p className="text-gray-500 text-xs">{exp.algorithm}</p>
              </td>

              <td className="py-3 px-3">
                <p className="text-white">{exp.dataset_name}</p>
                <p className="text-gray-500 text-xs">{exp.dataset_source}</p>
              </td>

              {/* Accuracy with colour coding */}
              <td className="py-3 px-3">
                <span className={`font-semibold ${
                  exp.accuracy >= 0.9  ? 'text-green-400' :
                  exp.accuracy >= 0.75 ? 'text-yellow-400' :
                                         'text-red-400'
                }`}>
                  {(exp.accuracy * 100).toFixed(2)}%
                </span>
              </td>

              <td className="py-3 px-3 text-gray-300">
                {exp.loss}
              </td>

              <td className="py-3 px-3 text-gray-300 font-mono text-xs">
                {exp.learning_rate}
              </td>

              <td className="py-3 px-3 text-gray-300">
                {exp.batch_size}
              </td>

              <td className="py-3 px-3 text-gray-300">
                {exp.epochs}
              </td>

              <td className="py-3 px-3 text-gray-500 text-xs">
                {new Date(exp.created_at).toLocaleDateString()}
              </td>

              <td className="py-3 px-3">
                <button
                  type="button"
                  disabled={deletingId === exp.experiment_id}
                  onClick={() => onDelete?.(exp)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-red-500/30
                             text-red-300 hover:bg-red-500/10 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {deletingId === exp.experiment_id ? 'Deleting...' : 'Delete'}
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}