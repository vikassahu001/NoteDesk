// ViewNotes.jsx

import React from "react";
import { useParams, useNavigate } from "react-router-dom"; // Import useNavigate
import { useSelector, useDispatch } from "react-redux"; // Import useDispatch
import CopyButton from "./CopyButton";
import { Trash2 } from "lucide-react"; // Import Trash icon
import { removeFromNotes } from "../redux/notesSlice"; // Import action

const ViewNotes = () => {
  const { id } = useParams();
  const allNotes = useSelector((state) => state.notes.notes);
  const note = allNotes.find((n) => n._id === id);
  const dispatch = useDispatch();
  const navigate = useNavigate(); // Initialize useNavigate

  // --- Theme-Responsive Classes (from Home.jsx) ---
  const containerClasses =
    "flex justify-center items-start min-h-screen pt-10 pb-20 sm:pt-10 transition-colors duration-300 bg-gray-100 dark:bg-gray-900 px-4 sm:px-6 lg:px-8";
  const editorWrapperClasses =
    "w-full max-w-4xl bg-white dark:bg-gray-800 rounded-xl shadow-xl dark:shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300";
  const headerClasses =
    "p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700";
  const titleHeaderClasses =
    "w-full bg-transparent text-gray-900 dark:text-gray-100 outline-none text-xl sm:text-2xl font-semibold";
  const toolbarContainerClasses =
    "flex justify-between items-center px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50";
  const contentAreaClasses =
    "custom-scroll w-full overflow-y-auto max-h-[60vh] bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-4 sm:p-6 font-sans text-base leading-relaxed whitespace-pre-wrap text-justify rounded-b-xl";



  const dateClasses = "text-sm text-gray-500 dark:text-gray-500 mt-2";

  // --- New Delete Handler ---
  function handleDeleteNote() {
    if (note) {
      dispatch(removeFromNotes(note._id));
      navigate("/notes"); // Redirect to the notes list after deletion
    }
  }

  if (!note) {
    return (
      <div className={containerClasses}>
        <p className="text-gray-500 dark:text-gray-400 text-2xl">
          Note not found.
        </p>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      <div className={editorWrapperClasses}>
        {/* Header: Title and Date */}
        <div className={headerClasses}>
          <h2 className={titleHeaderClasses}>{note.title}</h2>
          <div className={dateClasses}>
            Created: {new Date(note.createdAt).toLocaleString()}
          </div>
        </div>

        {/* Editor Area */}
        <div>
          {/* Toolbar */}
          <div className={toolbarContainerClasses}>
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full opacity-70"></span>
              <span className="w-3 h-3 bg-yellow-400 rounded-full opacity-70"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full opacity-70"></span>
            </div>

            {/* Action Buttons: Delete and Copy */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleDeleteNote}
                className="p-2 rounded-md text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900/50 transition"
                aria-label="Delete Note"
              >
                <Trash2 size={20} />
              </button>
              <CopyButton textToCopy={note.content} />
            </div>
          </div>

          {/* Read-only Content */}
          <div className={contentAreaClasses}>{note.content}</div>
        </div>
      </div>
    </div>
  );
};

export default ViewNotes;