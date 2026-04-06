"use client";

import dynamic from "next/dynamic";
import "easymde/dist/easymde.min.css";
import { useState, useEffect } from "react";

// Load SimpleMDE chỉ ở Client-side
const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
});

type MarkdownEditorProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
};

export default function MarkdownEditor({ value, onChange, label }: MarkdownEditorProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="space-y-4">
        {label && <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</label>}
        <div className="h-[300px] w-full bg-slate-50 border-none rounded-2xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-4 custom-mde">
      {label && <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">{label}</label>}
      <SimpleMDE 
        value={value} 
        onChange={onChange} 
        options={{
          minHeight: "200px",
          maxHeight: "400px",
          spellChecker: false,
          status: false,
          placeholder: "Nhập mô tả sản phẩm ở đây...",
          toolbar: [
            "bold", "italic", "heading", "|", 
            "quote", "unordered-list", "ordered-list", "|", 
            "link", "preview", "side-by-side", "fullscreen", "|", 
            "guide"
          ],
        }}
      />
      <style jsx global>{`
        .custom-mde .editor-toolbar {
          border-top-left-radius: 1rem;
          border-top-right-radius: 1rem;
          background-color: #f8fafc;
          border: none;
          padding: 0.75rem;
        }
        .custom-mde .CodeMirror {
          border-bottom-left-radius: 1rem;
          border-bottom-right-radius: 1rem;
          background-color: #f8fafc;
          border: none;
          font-family: inherit;
          padding: 0.5rem;
        }
        .custom-mde .editor-preview {
          background-color: white;
          padding: 1.5rem;
        }
      `}</style>
    </div>
  );
}
