import AceEditor, { type IAceEditorProps } from "react-ace";

// themes and modes for the editor and for each language
import "ace-builds/src-noconflict/mode-javascript";
import "ace-builds/src-noconflict/mode-html";
import "ace-builds/src-noconflict/mode-c_cpp";
import "ace-builds/src-noconflict/ext-language_tools";
import "ace-builds/src-noconflict/snippets/c_cpp";
import "ace-builds/src-noconflict/snippets/javascript";
import "ace-builds/src-noconflict/theme-cloud9_night";

type CodeEditorProps = Omit<IAceEditorProps, "value" | "onChange"> & {
  code: string;
  onChange: (code: string) => void;
};

export function CodeEditor({
  code = "",
  onChange,
  className = "",
  style,
  ...options
}: CodeEditorProps) {
  return (
    <AceEditor
      {...options}
      readOnly={options.readOnly ?? false}
      className={`code-editor ${className}`}
      placeholder="write your code here..."
      theme={options.theme ?? `cloud9_night`}
      minLines={options.minLines ?? 5}
      maxLines={options.maxLines ?? 25}
      style={{
        backgroundColor: "#1a1b26",
        ...style,
      }}
      width="100%"
      mode={options.mode}
      fontSize={options.fontSize ?? 15}
      lineHeight={options.lineHeight ?? 19}
      editorProps={{
        $blockScrolling: true, // Standard boilerplate to suppress warnings
      }}
      setOptions={{
        enableBasicAutocompletion: true,
        enableLiveAutocompletion: true,
        enableSnippets: true,
        showLineNumbers: true,
        tabSize: 2,
        ...options.setOptions,
      }}
      value={code}
      onChange={onChange}
    />
  );
}
