import React, { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Toolbar from "./Toolbar";
import BlockSelector from "./BlockSelector";

const Editor = ({
    content,
    onContentChange,
    savedBlocks = [],
    onBlockSelect,
    onBlockSave,
    onBlockDelete,
}) => {
    const [showBlockSelector, setShowBlockSelector] = useState(false);
    const [selectedBlockId, setSelectedBlockId] = useState(null);
    const editor = useEditor({
        extensions: [
            StarterKit,
            TextStyle,
            Color,
            TextAlign.configure({
                types: ["heading", "paragraph"],
            }),
            Underline,
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: "editor-link",
                },
            }),
            Image.configure({
                HTMLAttributes: {
                    class: "editor-image",
                },
            }),
        ],
        content: content || "<p>Начните печатать здесь...</p>",
        onUpdate: ({ editor }) => {
            onContentChange(editor.getHTML());
        },
    });

    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            editor.commands.setContent(content);
        }
    }, [content, editor]);

    const handleBlockInsert = (blockContent) => {
        if (editor) {
            editor.commands.insertContent(blockContent);
            setShowBlockSelector(false);
        }
    };

    const handleBlockSave = () => {
        if (editor && onBlockSave) {
            const currentContent = editor.getHTML();
            onBlockSave(currentContent);
        }
    };

    const handleBlockHighlight = (blockId) => {
        setSelectedBlockId(blockId);
        // Здесь можно добавить логику для выделения блока в редакторе
    };

    if (!editor) {
        return null;
    }

    return (
        <div className="editor-container">
            <Toolbar
                editor={editor}
                onBlockInsert={() => setShowBlockSelector(true)}
                onBlockSave={handleBlockSave}
            />
            <EditorContent
                editor={editor}
                className="editor-content"
                onMouseUp={() => {
                    // Проверяем, выделен ли блок при клике
                    const selection = editor.state.selection;
                    const selectedText = editor.state.doc.textBetween(
                        selection.from,
                        selection.to
                    );
                    if (selectedText.trim()) {
                        // Можно добавить логику для определения, является ли выделенный текст блоком
                    }
                }}
            />

            {showBlockSelector && (
                <BlockSelector
                    blocks={savedBlocks}
                    onBlockSelect={handleBlockInsert}
                    onClose={() => setShowBlockSelector(false)}
                />
            )}
        </div>
    );
};

export default Editor;
