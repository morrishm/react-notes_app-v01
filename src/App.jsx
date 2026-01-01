import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, settask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]

    copyTask.push({
      title: title,
      details: details
    })

    settask(copyTask)

    settitle('')
    setdetails('')
  }

  // DELETE FUNCTION
  const deleteNote = (index) => {
    const filtered = task.filter((elem, i) => i !== index)
    settask(filtered)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start p-4 sm:p-8 gap-10">

      <form
        onSubmit={submitHandler}
        className="flex flex-col gap-5 w-full max-w-xl bg-white rounded-xl border border-gray-200 shadow-sm p-6 sm:p-8"
      >

        <h2 className="text-2xl font-bold text-gray-900 text-center">
          Add a Note
        </h2>

        <input
          type="text"
          placeholder="Enter your Heading"
          className="p-3 rounded-lg border border-gray-300 outline-none focus:border-black focus:ring-1 focus:ring-black/30"
          value={title}
          onChange={(e) => settitle(e.target.value)}
        />

        <textarea
          placeholder="Write details..."
          className="p-3 rounded-lg border border-gray-300 outline-none focus:border-black focus:ring-1 focus:ring-black/30 resize-none h-32 sm:h-40"
          value={details}
          onChange={(e) => setdetails(e.target.value)}
        ></textarea>

        <button
          type="submit"
          className="mt-2 py-3 rounded-lg font-medium bg-black text-white hover:bg-gray-900 active:scale-95 transition"
        >
          Add Note
        </button>

      </form>

      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
        Your Recent Notes
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 w-full max-w-6xl">

        {
          task.map((elem, index) => {
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition space-y-3"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {elem.title}
                </h3>

                <p className="text-gray-600">
                  {elem.details}
                </p>

                <button
                  onClick={() => deleteNote(index)}
                  className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
                >
                  Delete
                </button>

              </div>
            )
          })
        }

      </div>

    </div>
  )
}

export default App
