import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: "",
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || "Unexpected error" };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Application ErrorBoundary:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="ambient-canvas flex items-center justify-center p-6">
          <div className="glass-panel max-w-md w-full rounded-3xl p-8 text-center">
            <h2 className="font-display text-2xl font-semibold mb-3">
              Une interruption est survenue
            </h2>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Rechargez la page pour reprendre votre lecture de BéninActu.
            </p>
            <Button
              onClick={() => window.location.reload()}
              className="rounded-xl px-6"
            >
              Recharger
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
