const setupGlobalErrorHandler = () => {
  window.addEventListener("unhandledrejection", (event) => {
    console.error("Unhandled Promise rejection:", event.reason);
    event.preventDefault();
  });

  window.addEventListener("error", (event) => {
    console.error("Uncaught error:", event.error || event.message);
    event.preventDefault();
  });
};

setupGlobalErrorHandler();
