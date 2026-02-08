const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Vision Estates</h1>
        <p>Real estate discovery with trusted verification.</p>
      </header>
      <section>
        <h2>API Base URL</h2>
        <p>{apiBaseUrl}</p>
      </section>
      <section>
        <h2>Next Steps</h2>
        <ul>
          <li>Wire listings to <code>/user-view/public-listings</code>.</li>
          <li>Add auth flows for <code>/auth/register</code> and <code>/auth/login</code>.</li>
          <li>Connect feedback to <code>/user-view/feedback</code>.</li>
        </ul>
      </section>
    </div>
  );
}
