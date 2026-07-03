import { useState } from "react";
import Editor from "@monaco-editor/react";
import ReactMarkdown from "react-markdown";
import Header from "./Header";
import axios from "axios";
import "./App.css";

function App() {

  const [code, setCode] = useState(
`function sum(a, b) {
  return a + b;
}`
  );

  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

 const reviewCode = async () => {

    setLoading(true);
    setReview("");

    try{

        const response = await axios.post(
            "http://localhost:3000/ai/get-review",
            {
                code
            }
        );

        setReview(response.data);

    }catch(error){

        console.log(error);

    }finally{

        setLoading(false);

    }

}

  // const [review, setReview] = useState("");
  // const [loading, setLoading] = useState(false);


  return (
  <main>

    <Header />

    <section className="workspace">

      <section className="left">

        <div className="editor">
          <Editor
            height="100%"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
          />
        </div>

      </section>

      <div className="right">

    {loading ? (

        <div className="loading">

            <div className="spinner"></div>

            <p>AI is reviewing your code...</p>

        </div>

    ) : (

        <ReactMarkdown>
            {review}
        </ReactMarkdown>

    )}

</div>

    </section>

    <button
    className="review-btn"
    onClick={reviewCode}
    disabled={loading}
>
    {loading ? "Reviewing..." : "🚀 Review Code"}
</button>

  </main>
);
}

export default App;