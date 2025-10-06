import React from 'react'

const History = () => {
  return (
    <div className="page history d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-sm" style={{ maxWidth: 900 }}>
        <div className="card-body p-4">
          <h1 className="card-title">History of React</h1>

          <p className="lead">
            React was created at Facebook to make building dynamic UIs easier.
            It popularized component-driven development and introduced the
            virtual DOM concept to efficiently update the UI.
          </p>

          <h5 className="mt-3">Key milestones</h5>
          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>Early experiments</strong>
                <div className="small text-muted">2009–2012 — internal at Facebook</div>
              </div>
              <span className="badge bg-primary rounded-pill">Pre-2013</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>Open sourced</strong>
                <div className="small text-muted">2013 — React was released to the public</div>
              </div>
              <span className="badge bg-primary rounded-pill">2013</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>Fiber rewrite</strong>
                <div className="small text-muted">2017 — React 16 (Fiber) improved reconciliation</div>
              </div>
              <span className="badge bg-primary rounded-pill">2017</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>Hooks introduced</strong>
                <div className="small text-muted">2019 — Hooks (useState, useEffect, etc.) for functional components</div>
              </div>
              <span className="badge bg-primary rounded-pill">2019</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>Gradual upgrades</strong>
                <div className="small text-muted">2020 — React 17 focused on gradual upgrades and compatibility</div>
              </div>
              <span className="badge bg-primary rounded-pill">2020</span>
            </li>

            <li className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <strong>Concurrent and performance features</strong>
                <div className="small text-muted">2022+ — React 18 and beyond added automatic batching, concurrent rendering primitives</div>
              </div>
              <span className="badge bg-primary rounded-pill">2022+</span>
            </li>
          </ul>

          <p className="mb-0">
            Today React continues to evolve, with a strong ecosystem (React
            Router, state libraries, tooling like Vite) and a large community.
          </p>
        </div>
      </div>
    </div>
  )
}

export default History