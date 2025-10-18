import React, { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Heading from "@tiptap/extension-heading";
import Toolbar from "./Toolbar";
import NotionToolbar from "./NotionToolbar";
import BlockSelector from "./BlockSelector";
import "./Editor.css";

const Editor = ({
    content,
    onContentChange,
    savedBlocks = [],
    onBlockSelect,
    onBlockSave,
    onBlockDelete,
    useNotionToolbar = true,
}) => {
    const [showBlockSelector, setShowBlockSelector] = useState(false);
    const [selectedBlockId, setSelectedBlockId] = useState(null);
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: false,
            }),
            Heading.configure({
                levels: [1, 2, 3],
            }),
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
            const jsonContent = editor.getJSON();
            onContentChange(jsonContent);
        },
        onSelectionUpdate: ({ editor }) => {},
    });

    useEffect(() => {
        if (editor && content) {
            // Если content - это JSON объект, используем его напрямую
            if (typeof content === "object" && content.type) {
                editor.commands.setContent(content);
            } else if (typeof content === "string") {
                // Если content - это HTML строка, конвертируем в JSON
                editor.commands.setContent(content);
            }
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
            {useNotionToolbar ? (
                <>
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

                    <NotionToolbar editor={editor} />
                </>
            ) : (
                <>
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
                </>
            )}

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
