import { useMemo, useState } from 'react'
import './todo.css'

const initialTasks = [
  {
    id: 1,
    title: 'Finalize landing page moodboard',
    category: 'Design',
    completed: false,
  },
  {
    id: 2,
    title: 'Prepare sprint notes for the client review',
    category: 'Work',
    completed: true,
  },
  {
    id: 3,
    title: 'Plan the weeknight workout schedule',
    category: 'Personal',
    completed: false,
  },
]

const filters = ['All', 'Active', 'Completed']

function Todo() {
  const [tasks, setTasks] = useState(initialTasks)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Personal')
  const [filter, setFilter] = useState('All')

  const completedCount = tasks.filter((task) => task.completed).length
  const activeCount = tasks.length - completedCount
  const completionRate = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0

  const visibleTasks = useMemo(() => {
    if (filter === 'Active') {
      return tasks.filter((task) => !task.completed)
    }

    if (filter === 'Completed') {
      return tasks.filter((task) => task.completed)
    }

    return tasks
  }, [filter, tasks])

  const todayLabel = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date())

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      return
    }

    setTasks((currentTasks) => [
      {
        id: Date.now(),
        title: trimmedTitle,
        category,
        completed: false,
      },
      ...currentTasks,
    ])
    setTitle('')
  }

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const deleteTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  const clearCompleted = () => {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed))
  }

  return (
    <main className="todo-shell">
      <section className="todo-app">
        <div className="todo-backdrop todo-backdrop-left" aria-hidden="true" />
        <div className="todo-backdrop todo-backdrop-right" aria-hidden="true" />

        <header className="todo-hero">
          <div className="todo-eyebrow">Curated productivity dashboard</div>
          <div className="todo-hero-copy">
            <div>
              <p className="todo-date">{todayLabel}</p>
              <h1>Plan beautifully. Finish confidently.</h1>
              <p className="todo-subtitle">
                A responsive to-do experience with polished motion, strong
                hierarchy, and a layout built to feel premium on every screen.
              </p>
            </div>

            <aside className="todo-highlight-card">
              <span className="highlight-label">Today&apos;s focus</span>
              <strong>{activeCount} tasks still in motion</strong>
              <p>
                Keep the momentum going with clear priorities, soft interactions,
                and a clean visual rhythm.
              </p>
            </aside>
          </div>
        </header>

        <section className="todo-dashboard" aria-label="Overview">
          <article className="stat-card stat-card-primary">
            <span>Total tasks</span>
            <strong>{tasks.length}</strong>
            <p>Everything you are tracking in one place.</p>
          </article>
          <article className="stat-card">
            <span>In progress</span>
            <strong>{activeCount}</strong>
            <p>Fresh priorities waiting for your attention.</p>
          </article>
          <article className="stat-card">
            <span>Completed</span>
            <strong>{completedCount}</strong>
            <p>Finished work that is already off your mind.</p>
          </article>
          <article className="stat-card stat-card-progress">
            <div className="progress-head">
              <span>Progress</span>
              <strong>{completionRate}%</strong>
            </div>
            <div
              className="progress-bar"
              role="progressbar"
              aria-valuenow={completionRate}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label="Task completion progress"
            >
              <span style={{ width: `${completionRate}%` }} />
            </div>
            <p>Small wins stack up quickly when the system stays simple.</p>
          </article>
        </section>

        <section className="todo-main-panel">
          <div className="todo-composer-panel">
            <div className="panel-heading">
              <span className="panel-kicker">Create a task</span>
              <h2>Add something worth checking off</h2>
            </div>

            <form className="todo-form" onSubmit={handleSubmit}>
              <label className="input-group">
                <span>Task name</span>
                <input
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="For example: Refine mobile navigation"
                />
              </label>

              <label className="input-group input-group-compact">
                <span>Category</span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  <option value="Personal">Personal</option>
                  <option value="Work">Work</option>
                  <option value="Design">Design</option>
                  <option value="Study">Study</option>
                </select>
              </label>

              <button className="create-button" type="submit">
                Add task
              </button>
            </form>
          </div>

          <div className="todo-list-panel">
            <div className="todo-list-header">
              <div className="panel-heading">
                <span className="panel-kicker">Task flow</span>
                <h2>Smart, clean, and easy to scan</h2>
              </div>

              <div className="filter-row" role="tablist" aria-label="Task filter">
                {filters.map((filterOption) => (
                  <button
                    key={filterOption}
                    type="button"
                    className={
                      filter === filterOption
                        ? 'filter-chip filter-chip-active'
                        : 'filter-chip'
                    }
                    onClick={() => setFilter(filterOption)}
                  >
                    {filterOption}
                  </button>
                ))}
              </div>
            </div>

            <div className="todo-list">
              {visibleTasks.length > 0 ? (
                visibleTasks.map((task) => (
                  <article
                    key={task.id}
                    className={
                      task.completed ? 'task-card task-card-complete' : 'task-card'
                    }
                  >
                    <button
                      type="button"
                      className={
                        task.completed
                          ? 'task-toggle task-toggle-complete'
                          : 'task-toggle'
                      }
                      onClick={() => toggleTask(task.id)}
                      aria-label={`Mark ${task.title} as ${
                        task.completed ? 'active' : 'completed'
                      }`}
                    >
                      <span />
                    </button>

                    <div className="task-copy">
                      <div className="task-topline">
                        <span className="task-category">{task.category}</span>
                        <span className="task-status">
                          {task.completed ? 'Done' : 'Active'}
                        </span>
                      </div>
                      <h3>{task.title}</h3>
                    </div>

                    <button
                      type="button"
                      className="task-delete"
                      onClick={() => deleteTask(task.id)}
                    >
                      Remove
                    </button>
                  </article>
                ))
              ) : (
                <div className="empty-state">
                  <span className="empty-badge">No tasks here</span>
                  <h3>The current filter is clear</h3>
                  <p>
                    Add a new task or switch the filter to bring your workflow
                    back into view.
                  </p>
                </div>
              )}
            </div>

            <div className="todo-footer">
              <p>
                {activeCount} active task{activeCount === 1 ? '' : 's'} left to
                complete
              </p>
              <button type="button" className="clear-button" onClick={clearCompleted}>
                Clear completed
              </button>
            </div>
          </div>
        </section>
      </section>
    </main>
  )
}
