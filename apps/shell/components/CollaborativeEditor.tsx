export default function CollaborativeEditor({
  localChange,
  text,
}: {
  localChange: (newValue: string) => void;
  text: string;
}) {
  return (
    <div className="bg-white rounded">
      <h3>Notes</h3>
      <textarea
        autoFocus
        className="focus:outline-none"
        value={text}
        onChange={(e) => localChange(e.target.value)}
        rows={15}
        style={{ width: "25vw", height: "80vh", fontSize: 16 }}
      />
    </div>
  );
}
