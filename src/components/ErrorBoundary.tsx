import { Component, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public declare props: ErrorBoundaryProps;
  public state: ErrorBoundaryState = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || "A apărut o eroare neașteptată.",
    };
  }

  componentDidCatch(error: Error) {
    console.error("App ErrorBoundary:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-4 shadow-sm">
            <h1 className="text-xl font-bold text-slate-900 font-display">
              Ceva nu a funcționat corect
            </h1>
            <p className="text-sm text-slate-600">
              Reîncarcă pagina pentru a continua învățarea. Progresul salvat rămâne în siguranță.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary px-6 py-2.5 rounded-full text-sm font-semibold"
            >
              Reîncarcă aplicația
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
