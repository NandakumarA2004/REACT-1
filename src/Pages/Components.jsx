import React from 'react'

const Components = () => {
  return (
    <div className="page components d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-sm" style={{ maxWidth: 900 }}>
        <div className="card-body p-4">
          <h1 className="card-title">React Components & Patterns</h1>

          <p className="lead">
            Components are the building blocks of any React app. Below are the
            most common component types and patterns you'll encounter.
          </p>

          <h5 className="mt-3">Component types</h5>
          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item">
              <strong>Functional components</strong> — simple functions that
              return JSX. With Hooks, they can hold state and side effects.
            </li>
            <li className="list-group-item">
              <strong>Class components</strong> — older syntax that includes
              lifecycle methods and state (less common since Hooks).
            </li>
            <li className="list-group-item">
              <strong>Pure components</strong> — components that avoid
              unnecessary renders by comparing props (React.PureComponent or memo).
            </li>
          </ul>

          <h5>Common patterns</h5>
          <div className="row mb-3">
            <div className="col-md-6">
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  <strong>Presentational vs Container</strong> — separate UI from
                  logic/state.
                </li>
                <li className="list-group-item">
                  <strong>Higher-order components (HOC)</strong> — functions that
                  return enhanced components.
                </li>
                <li className="list-group-item">
                  <strong>Compound components</strong> — components that work
                  together (e.g., Tabs with Tab and TabList children).
                </li>
              </ul>
            </div>

            <div className="col-md-6">
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  <strong>Controlled vs Uncontrolled</strong> — controlled
                  components accept value via props, uncontrolled use refs.
                </li>
                <li className="list-group-item">
                  <strong>Render props</strong> — components that accept a
                  function prop to control rendering.
                </li>
                <li className="list-group-item">
                  <strong>Custom Hooks</strong> — extract reusable stateful
                  logic into functions (useXxx).
                </li>
              </ul>
            </div>
          </div>

          <p className="mb-0">
            Best practice: keep components small and focused, pass data via
            props, and extract shared logic into hooks or utilities. Use
            composition over inheritance.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Components