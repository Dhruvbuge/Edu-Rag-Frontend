export default function ChatInput({ onSend, setImage }) {
  return (
    <div className="chat-input">
      <label className="image-btn">
        +
        <input type="file" hidden onChange={e => setImage(e.target.files[0])} />
      </label>

      <input
        placeholder="Ask Something ... Uplode an image...?"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSend(e.target.value);
            e.target.value = "";
          }
        }}
      />

      <button onClick={() => onSend()}>Send</button>
    </div>
  );
}
