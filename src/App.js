import "./css/App.css";
import Header from "./elemets/header";
import Form from "./elemets/form";
import { useEffect, useRef, useState } from "react";
import autosize from "autosize";

function App() {
  const [mark , setMark] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    // Panggil autosize pada elemen textarea yang ingin Anda auto-expand
    if (textareaRef.current) {
      autosize(textareaRef.current);
    }
  }, []);
  return (
    <div className="App">
      <Header />
      <Form text={mark} setText={setMark}/>
      <div className="example">
      <textarea ref={textareaRef} placeholder="Tulis sesuatu..." />
      </div>
    </div>
  );
}

export default App;
