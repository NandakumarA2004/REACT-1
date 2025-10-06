import React from 'react'

const Home = () => {
  return (
    <div className="page home d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-sm rounded" style={{ maxWidth: 900 }}>
        <div className="card-body p-4">
          <h1 className="card-title">Introduction to React</h1>

          <p className="card-text">
            React is a JavaScript library for building user interfaces. It
            encourages composing UIs from small, reusable pieces called
            components and updates the DOM efficiently when your data changes.
          </p>

          <h5>Core concepts</h5>
          <ul>
            <li>
              <strong>Components:</strong> Encapsulated, reusable pieces of UI
              (usually functions).
            </li>
            <li>
              <strong>JSX:</strong> A syntax that looks like HTML inside
              JavaScript — it makes describing UI easier.
            </li>
            <li>
              <strong>Props:</strong> Read-only inputs passed into components
              to customize them.
            </li>
            <li>
              <strong>State:</strong> Local data a component manages that can
              change over time and cause re-renders.
            </li>
            <li>
              <strong>Hooks:</strong> Functions such as <code>useState</code>
              and <code>useEffect</code> that let you add state and side
              effects to functional components.
            </li>
            <li>
              <strong>Virtual DOM:</strong> React keeps a lightweight copy of
              the DOM to compute minimal updates for better performance.
            </li>
          </ul>

          <h5>Getting started</h5>
          <ol>
            <li>Create small components and compose them to form pages.</li>
            <li>Use props to pass data and callbacks between components.</li>
            <li>Manage local state with hooks like <code>useState</code>.</li>
            <li>
              Run side effects (data fetching, subscriptions) inside
              <code>useEffect</code>.
            </li>
          </ol>

          <p className="mb-0">
            To learn more, visit the official documentation at{' '}
            <a href="https://reactjs.org" target="_blank" rel="noreferrer">
              reactjs.org
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home