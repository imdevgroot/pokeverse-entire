import { Suspense } from 'react';
import CompareClient from './CompareClient';

export default function ComparePage() {
  return (
    <Suspense fallback={
      <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-secondary)' }}>
        Loading comparison...
      </div>
    }>
      <CompareClient />
    </Suspense>
  );
}
