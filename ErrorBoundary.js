import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error: error,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.log("Error:", error);
    console.log("Error Info:", errorInfo);

    // Here you can send the error to
    // an error monitoring service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h1>Something went wrong 😔</h1>

          <p>{this.state.error?.message}</p>

          <button
            onClick={() =>
              this.setState({
                hasError: false,
                error: null,
              })
            }
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
