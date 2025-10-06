import React from 'react'

const Comparion = () => {
  return (
    <div className="page comparion d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-sm" style={{ maxWidth: 1000 }}>
        <div className="card-body p-4">
          <h1 className="card-title">Comparing React</h1>

          <p className="lead">
            A short comparison of React with other popular front-end
            frameworks/libraries and common tradeoffs to consider.
          </p>

          <div className="table-responsive mb-3">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Library / Framework</th>
                  <th>Strengths</th>
                  <th>When to choose</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>React</strong></td>
                  <td>Large ecosystem, component model, hooks, wide community support</td>
                  <td>When you need flexibility, many libraries, and long-term community support</td>
                </tr>

                <tr>
                  <td><strong>Angular</strong></td>
                  <td>Full framework (routing, DI, forms) with strong conventions</td>
                  <td>When you want an all-in-one framework and strict structure</td>
                </tr>

                <tr>
                  <td><strong>Vue</strong></td>
                  <td>Progressive framework, approachable, single-file components</td>
                  <td>When you prefer a gentle learning curve and integrated tooling</td>
                </tr>

                <tr>
                  <td><strong>Svelte</strong></td>
                  <td>Compile-time optimized, smaller bundles, straightforward reactivity</td>
                  <td>When minimal bundle size and runtime performance matter</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h5>Common tradeoffs</h5>
          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item">
              <strong>Flexibility vs Convention:</strong> React gives more choices
              (routing, state management) while frameworks like Angular provide
              strict conventions out of the box.
            </li>
            <li className="list-group-item">
              <strong>Bundle size vs developer ergonomics:</strong> Libraries that
              compile away (Svelte) can deliver smaller bundles; React relies on
              runtime but has excellent developer tooling.
            </li>
            <li className="list-group-item">
              <strong>Community & Ecosystem:</strong> React's ecosystem is vast,
              which makes finding libraries and hiring experienced developers
              easier.
            </li>
          </ul>

          <p className="mb-0">
            In summary: choose the tool that matches your team's needs — React is
            a solid default for most apps because of its flexibility and
            ecosystem, but other frameworks may win when you need stricter
            opinions or smallest possible bundles.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Comparion