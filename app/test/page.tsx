"use client"


// components/TextEditor.tsx
'use client';

import React, { useState, useRef } from 'react';

interface TextEditorProps {
  initialContent?: string;
  onSave?: (content: string) => void;
}

const TextEditor: React.FC<TextEditorProps> = ({ 
  initialContent = '', 
  onSave 
}) => {
  const [content, setContent] = useState(initialContent);
  const [showToolbar, setShowToolbar] = useState(false);
  const [selectionRange, setSelectionRange] = useState<Range | null>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const [linkUrl, setLinkUrl] = useState('');
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);

  // Handle text selection
  const handleSelection = () => {
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed) {
      const range = selection.getRangeAt(0);
      const editorElement = editorRef.current;
      
      if (editorElement && editorElement.contains(range.commonAncestorContainer)) {
        setSelectionRange(range);
        setShowToolbar(true);
      }
    } else {
      setShowToolbar(false);
    }
  };

  // Apply bold formatting
  const applyBold = () => {
    if (!selectionRange) return;
    
    document.execCommand('bold', false, '');
    setShowToolbar(false);
    setContent(editorRef.current?.innerHTML || '');
  };

  // Apply link formatting
  const applyLink = () => {
    if (!selectionRange || !linkUrl) return;
    
    const url = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;
    document.execCommand('createLink', false, url);
    setIsLinkModalOpen(false);
    setLinkUrl('');
    setShowToolbar(false);
    setContent(editorRef.current?.innerHTML || '');
  };

  // Remove link
  const removeLink = () => {
    document.execCommand('unlink', false, '');
    setShowToolbar(false);
    setContent(editorRef.current?.innerHTML || '');
  };

  const handleSave = () => {
    if (onSave) {
      onSave(content);
    }
  };

  return (
    <div className="editor-container">
      <div
        ref={editorRef}
        contentEditable
        className="editor-content"
        onMouseUp={handleSelection}
        onKeyUp={handleSelection}
        dangerouslySetInnerHTML={{ __html: content }}
        onInput={(e) => setContent(e.currentTarget.innerHTML)}
      />

      {/* Toolbar that appears when text is selected */}
      {showToolbar && (
        <div className="bg-black text-white flex flex-row space-x-3 p-2">
          <button onClick={applyBold} className="bg-white text-black rounded-full p-4">
            <strong>B</strong>
          </button>
          <button onClick={() => setIsLinkModalOpen(true)} className="bg-white text-black rounded-full p-4">
            🔗
          </button>
          <button onClick={removeLink} className="bg-white text-black rounded-full p-4">
            ⛓️
          </button>
        </div>
      )}

      {/* Link Modal */}
      {isLinkModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Insert Link</h3>
            <input
              type="text"
              placeholder="Enter URL (e.g., https://example.com)"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              className="link-input"
            />
            <div className="modal-actions">
              <button onClick={() => setIsLinkModalOpen(false)} className="cancel-btn">
                Cancel
              </button>
              <button onClick={applyLink} className="save-btn">
                Insert Link
              </button>
            </div>
          </div>
        </div>
      )}

      <button onClick={handleSave} className="save-content-btn">
        Save Content
      </button>
    </div>
  );
};



const TestPage = () => {
  const [content, setContent] = useState<string>('');
  const handleSave = (content: string) => {
    console.log("Saving conten: ", content)
  };


  return (
    <div className='h-screen'>
      <p className='mt-90'>
        Add text down below
      </p>


      <TextEditor />

    </div>
  )
}

export default TestPage;