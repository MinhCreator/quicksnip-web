import { createPortal } from "react-dom";

export default function Portal({ children }) {
  return createPortal(children, document.body);
}

// Usage:
// <Portal>
//   <div className="toast">Notification!</div>
// </Portal>
