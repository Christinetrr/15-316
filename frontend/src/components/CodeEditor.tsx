import { Editor } from '@monaco-editor/react';
import { useRef } from 'react';

interface CodeEditorProps {
  code: string;
  onChange: (value: string | undefined) => void;
  language?: string;
  readOnly?: boolean;
}

export default function CodeEditor({
  code,
  onChange,
  language = 'javascript',
  readOnly = false,
}: CodeEditorProps) {
  const editorRef = useRef<any>(null);

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  return (
    <div style={{ height: '100%', border: '1px solid #ccc', borderRadius: '4px' }}>
      <Editor
        height="100%"
        language={language}
        value={code}
        onChange={onChange}
        onMount={handleEditorDidMount}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          readOnly,
          wordWrap: 'on',
          automaticLayout: true,
        }}
      />
    </div>
  );
}

