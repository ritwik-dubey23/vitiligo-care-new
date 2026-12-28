import { Component } from 'react';
import { redirectToHomeSafely } from '../utils/navigationGuard.ts';

/**
 * Catches unexpected runtime or lazy-chunk errors and redirects straight to "/"
 * instead of leaving visitors stuck on a broken screen or Go Back prompt.
 * A timestamp guard inside redirectToHomeSafely prevents redirect loops.
 */
export default class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, redirectBlocked: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('[AppErrorBoundary] Recovered from rendering error:', error?.message || error);
    const redirected = redirectToHomeSafely();
    if (!redirected) {
      this.setState({ redirectBlocked: true });
    }
  }

  render() {
    if (this.state.hasError) {
      if (!this.state.redirectBlocked) {
        return null;
      }

      return (
        <section className="min-h-[60vh] flex flex-col items-center justify-center px-5 py-20 text-center bg-[#F5F1E9] text-[#292C29]">
          <h1 className="font-display text-3xl text-[#243D35]">Vitiligo Care</h1>
          <p className="text-sm text-[#525752] mt-3 max-w-md">
            We encountered a temporary issue loading this view. Use the button below to open the
            homepage directly.
          </p>
          <button
            type="button"
            onClick={() => window.location.replace('/')}
            className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#243D35] text-[#F5F1E9] text-sm font-medium hover:bg-[#1B2F28] transition-colors min-h-[44px] cursor-pointer"
          >
            Back to Home
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}
