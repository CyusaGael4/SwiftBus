export function TableMessage({ colSpan, children, error }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-6 py-12 text-center">
        <p className={`text-[13px] ${error ? 'text-[#A94A30]' : 'text-muted'}`}>
          {error || children}
        </p>
      </td>
    </tr>
  );
}
