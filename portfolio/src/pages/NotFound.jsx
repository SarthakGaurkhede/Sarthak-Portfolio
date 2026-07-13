import React from 'react';
import { Link } from '../lib/router.jsx';

export default function NotFound() {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl text-center min-h-[50vh] flex flex-col items-center justify-center">
      <div className="font-display-lg text-[64px] text-primary mb-md">404</div>
      <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg">
        This page doesn't exist — or hasn't been built yet.
      </p>
      <Link
        to="/"
        className="bg-primary text-on-primary font-label-caps text-label-caps px-lg py-sm rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all"
      >
        Back to Home
      </Link>
    </div>
  );
}
