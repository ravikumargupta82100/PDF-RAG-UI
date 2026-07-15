import { useState } from "react";
import api from "../services/api";
function Chat() {

    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const askAI = async () => {

        if (!question.trim()) {
            alert("Please enter a question");
            return;
        }

        try {

            setLoading(true);

            const response = await api.get("/api/document/search", {
                params: {
                    question: question
                }
            });

            setAnswer(response.data);

        } catch (error) {

            console.error(error);
            alert("Something went wrong.");

        } finally {

            setLoading(false);

        }
    };

    return (
        <div>

            <h2>AI Chat</h2>

            <input
                type="text"
                placeholder="Ask a question..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
            />

            <button onClick={askAI}>
                Ask AI
            </button>

            <hr />
            {loading ? (
                <p>Thinking...</p>
            ) : (
                <p>{answer}</p>
            )}



        </div>
    );
}

export default Chat;