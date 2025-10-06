import React from 'react'

const Version = () => {
  return (
    <div className="page version d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-sm" style={{ maxWidth: 900 }}>
        <div className="card-body p-4">
          <h1 className="card-title">React Versions & Highlights</h1>

          <p className="lead">
            A concise overview of major React releases and what they brought to
            the ecosystem.
          </p>

          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>React 0.x / 0.3+</strong>
                <div className="small text-muted">Early releases — component model and JSX experimentation</div>
              </div>
              <span className="badge bg-secondary rounded-pill">0.x</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>React 0.14 / 15</strong>
                <div className="small text-muted">Separation of concerns between components and DOM; improved tooling</div>
              </div>
              <span className="badge bg-secondary rounded-pill">0.14 / 15</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>React 16 (Fiber)</strong>
                <div className="small text-muted">Rewritten core (Fiber) for better reconciliation and async rendering</div>
              </div>
              <span className="badge bg-primary rounded-pill">16</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>React 16.8 (Hooks)</strong>
                <div className="small text-muted">Introduction of Hooks (useState, useEffect) enabling functional components to hold state</div>
              </div>
              <span className="badge bg-primary rounded-pill">16.8</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>React 17</strong>
                <div className="small text-muted">Focused on gradual upgrades and improved compatibility</div>
              </div>
              <span className="badge bg-primary rounded-pill">17</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>React 18</strong>
                <div className="small text-muted">Automatic batching, startTransition, and concurrent rendering primitives</div>
              </div>
              <span className="badge bg-primary rounded-pill">18</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>React 19+</strong>
                <div className="small text-muted">Ongoing improvements in performance, ergonomics, and developer experience (your project currently depends on React 19+)</div>
              </div>
              <span className="badge bg-success rounded-pill">19+</span>
            </li>
          </ul>

          <p className="mb-0">
            Each major release focused on performance, developer ergonomics, and
            compatibility with existing apps. For full details consult the
            official release notes on the React website.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Version