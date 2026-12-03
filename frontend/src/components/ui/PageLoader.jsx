import Brand from './Brand.jsx';
import Spinner from './Spinner.jsx';

// One loading surface for a whole page. Pages return this before rendering
// their cards and tables so every section appears together, fully populated.
export default function PageLoader({ label = 'Loading your data' }) {
  return (
    <div className="flex min-h-[calc(100svh-4rem)] items-center justify-center px-4 py-16">
      <div className="flex flex-col items-center gap-6">
        <Brand onLight />
        <Spinner size="lg" label={label} />
      </div>
    </div>
  );
}
