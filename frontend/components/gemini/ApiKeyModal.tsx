import { saveGeminiApiKey } from "@/utils/gemini.utils";
import { useState } from "react";

export default function ApiKeyModal({ onSave }) {
  const [apiKey, setApiKey] = useState("");

  const handleSave = () => {
    if (apiKey.trim()) {
      saveGeminiApiKey(apiKey.trim());
      onSave(true);
    } else {
      onSave(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-lg font-bold mb-2">Entrez votre API Key</h2>
        <p className="text-sm mb-4">
          Obtenez votre clé sur{" "}
          <a
            href="https://aistudio.google.com/api-keys"
            target="_blank"
            className="text-blue-600 underline"
          >
            Google AI Studio
          </a>
          .
        </p>
        <input
          type="text"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          className="w-full border border-gray-300 rounded p-2 mb-4"
        />
        <div className="flex justify-end space-x-2">
          <button
            onClick={() => onSave(false)}
            className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 transition"
          >
            Exit
          </button>
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Sauvegarder
          </button>
        </div>
      </div>
    </div>
  );
}
