import ReactMarkdown from "react-markdown";

import "./Previewer.css";

export function Previewer({ markDown }: { markDown: string }) {
  return (
    <div className="previewer-container">
      <div className="title-previewer">Previewer</div>
      <div className="content-previewer">
        <ReactMarkdown>{markDown}</ReactMarkdown>
      </div>
    </div>
  );
}
