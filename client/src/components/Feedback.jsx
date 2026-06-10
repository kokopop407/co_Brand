export function PageLoading({ label = 'Loading...' }) {
  return <p className="loading-state">{label}</p>;
}

export function PageError({ message }) {
  return <p className="alert">{message}</p>;
}

export function EmptyState({ children }) {
  return <p className="empty-state">{children}</p>;
}
