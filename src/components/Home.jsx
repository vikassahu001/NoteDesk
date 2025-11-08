// Home.jsx

import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { addToNotes, updateNotes } from "../redux/notesSlice";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import CopyButton from "./CopyButton";
import { XCircle } from "lucide-react";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [originalNote, setOriginalNote] = useState(null); // Track original note for updates
  const [searchParams, setSearchParams] = useSearchParams();
  const notesId = searchParams.get("notesId");
  const dispatch = useDispatch();
  const allNotes = useSelector((state) => state.notes.notes);

  useEffect(() => {
    if (notesId) {
      const note = allNotes.find((n) => n._id === notesId);
      if (note) {
        setTitle(note.title);
        setValue(note.content);
        setOriginalNote({ title: note.title, content: note.content });
      }
    } else {
      setTitle("");
      setValue("");
      setOriginalNote(null);
    }
  }, [notesId, allNotes]);

  function createNotes() {
    // Prevent saving if no changes
    if (notesId && !hasChanges()) return;

    if (!title.trim() || !value.trim()) {
      toast.error("Please fill in both title and content!", {
        id: "empty-note-toast",
      });
      return;
    }

    const note = {
      title,
      content: value,
      _id: notesId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (notesId) {
      dispatch(updateNotes(note));

    } else {
      dispatch(addToNotes(note));

    }

    setTitle("");
    setValue("");
    setOriginalNote(null);
    setSearchParams({});
  }

  // --- Clear Handlers ---
  const clearTitle = () => setTitle("");
  const clearContent = () => setValue("");

  // --- Check if changes have been made ---
  const hasChanges = () => {
    if (!originalNote) return title.trim() || value.trim(); // New note
    return title !== originalNote.title || value !== originalNote.content; // Existing note
  };

  // --- Tailwind Class Structure ---
  const containerClasses =
    "flex justify-center items-start min-h-screen pt-8 pb-16 sm:pt-10 transition-colors duration-300 bg-gray-100 dark:bg-gray-900 px-4 sm:px-6 lg:px-8";
  const editorWrapperClasses =
    "w-full max-w-4xl bg-white dark:bg-gray-800 rounded-xl shadow-xl dark:shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300";
  const headerClasses =
    "p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 flex items-center relative";
  const titleInputClasses =
    "w-full bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none text-xl sm:text-2xl font-semibold transition-all pr-8";
  const toolbarContainerClasses =
    "flex justify-between items-center px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 relative";
  const textareaClasses =
    "w-full bg-white dark:bg-gray-800 text-justify dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none p-4 sm:p-6 resize-none min-h-[500px] sm:min-h-[300px] md:min-h-[300px] font-sans text-base leading-relaxed transition-colors duration-300 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200 dark:scrollbar-track-gray-700 scrollbar-thumb-rounded";
  const saveButtonClasses =
    "mt-4 w-full sm:w-auto px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50";

  return (
    <div className={containerClasses}>
      <div className={editorWrapperClasses}>
        {/* Header Input with Clear Button */}
        <div className={headerClasses}>
          <input
            id="note-title"
            className={titleInputClasses}
            type="text"
            autoComplete="off"
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {title && (
            <XCircle
              size={20}
              onClick={clearTitle}
              className="absolute right-4 sm:right-6 text-gray-400 hover:text-red-500 cursor-pointer transition-colors"
              aria-label="Clear Title"
            />
          )}
        </div>

        {/* Editor Area */}
        <div className="flex flex-col">
          {/* Toolbar with Clear Content Button */}
          <div className={toolbarContainerClasses}>
            <div className="flex gap-2">
              {/* Decorative Window Controls */}
              <span className="w-3 h-3 bg-red-500 rounded-full opacity-70"></span>
              <span className="w-3 h-3 bg-yellow-400 rounded-full opacity-70"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full opacity-70"></span>
            </div>

            <div className="flex items-center gap-2">
              {/* Clear Content Button */}
              {value && (
                <button
                  onClick={clearContent}
                  className="flex items-center gap-1.5 p-2 rounded-md text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                  aria-label="Clear Content"
                >
                  Clear <XCircle size={16} />
                </button>
              )}

              <CopyButton textToCopy={value} />
            </div>
          </div>

          {/* Textarea */}
          <textarea
            id="note-content"
            className={textareaClasses}
            value={value}
            autoComplete="off"
            placeholder="Start typing your notes here..."
            onChange={(e) => setValue(e.target.value)}
          />
        </div>

        {/* Action Button */}
        <div className="p-4 sm:p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end">
          <button
            onClick={createNotes}
            disabled={!hasChanges()}
            className={`${saveButtonClasses} ${
              !hasChanges() ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {notesId ? "Update Note" : "Save New Note"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;