import type { ChangeEvent } from "react";
import "./Editor.css";

export function Editor({
  setMarkDown,
}: {
  setMarkDown: React.Dispatch<React.SetStateAction<string>>;
}) {
  const setMarkDownText = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMarkDown(e.currentTarget.value);
  };

  return (
    <div className="editor-container">
      <div className="title-editor">Editor</div>
      <textarea
        onChange={setMarkDownText}
        title="content-editor"
        className="content-editor"
      ></textarea>
    </div>
  );
}
