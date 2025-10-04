import { ReactMarkdown } from "react-markdown/lib/react-markdown";
import "../css/markdown.css";


const Markdown = ({text}) => {
    return <div className="markdown-wrapper">
    <ReactMarkdown>{text}</ReactMarkdown>
    </div>;
}

export default Markdown;