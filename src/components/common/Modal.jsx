export default function Modal({ children, close }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && close()}>
      <div className="modal-panel">{children}</div>
    </div>
  )
}
