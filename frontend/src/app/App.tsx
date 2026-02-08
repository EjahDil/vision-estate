import { Suspense } from "react";
import AppRoutes from "./routes";

const App = () => (
  <Suspense fallback={<div className="p-6 text-sm text-muted">Loading...</div>}>
    <AppRoutes />
  </Suspense>
);

export default App;
