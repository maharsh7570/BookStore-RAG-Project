const RAG_API = "http://127.0.0.1:8000";

export async function uploadDocument(file) {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${RAG_API}/upload`, {
        method: "POST",
        body: formData,
    });

    if (!res.ok) {
        throw new Error("Upload failed");
    }

    return res.json();
}

export async function askQuestion(question) {
    const res = await fetch(`${RAG_API}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
    });

    if (!res.ok) {
        throw new Error("Question Failed");
    }

    return res.json();
}
