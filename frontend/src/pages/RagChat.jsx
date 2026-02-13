import { useState } from "react";
import { uploadDocument, askQuestion } from "../services/ragApi";

function RagChat() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    await uploadDocument(file);
    alert("Document uploaded");
  };

  const handleAsk = async () => {
    setLoading(true);
    const res = await askQuestion(question);
    setAnswer(res.answer);
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-2xl font-bold mb-4">Document Q&A (RAG)</h1>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload} className="block mt-2 border px-3 py-1">
        Upload Document
      </button>

      <hr className="my-4" />

      <textarea
        placeholder="Ask a question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="border w-full p-2"
      />

      <button
        onClick={handleAsk}
        disabled={loading}
        className="mt-2 bg-black text-white px-4 py-2"
      >
        Ask
      </button>

      {answer && (
        <div className="mt-4 p-3 border bg-gray-50">
          <strong>Answer:</strong>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default RagChat;
