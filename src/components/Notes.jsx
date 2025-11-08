// Notes.jsx

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromNotes } from "../redux/notesSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { Edit, Eye, Trash2, Copy, Share2 } from "lucide-react"; // Using icons

const Notes = () => {
  const notes = useSelector((state) => state.notes.notes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = notes
    .filter((note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // Show newest first

  function handleDelete(notesId) {
    dispatch(removeFromNotes(notesId));
  }

  function handleShare(note) {
    // Corrected: Share the specific note's view link
    const shareLink = `${window.location.origin}/notes/${note._id}`;
    navigator.clipboard
      .writeText(shareLink)
      .then(() =>
        toast.success(`Link copied for "${note.title}"`, {
          id: "empty-note-toast",
        } )
      )
      .catch(() =>
        toast.error("Failed to copy link!", {
          id: "empty-note-toast",
        })
      );
  }

  function handleCopy(noteContent) {
    // Corrected: Copy the note's content, not the object
    navigator.clipboard.writeText(noteContent);
    toast.success("Copied to clipboard!", {
      id: "empty-note-toast",
    });
  }

  // --- Reusable Tailwind Classes ---
  const pageContainer =
    "min-h-screen bg-gray-100 dark:bg-gray-900 pt-10 pb-20 px-4 sm:px-6 lg:px-8"; // Consistent padding
  const searchInput =
    "w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition";
  const gridContainer =
    "grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8"; // Reduced to 2 columns for max-w-4xl

  const card =
    "bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl";
  const cardContent = "p-6 flex-grow";
  const cardTitle =
    "text-xl font-semibold text-gray-900 dark:text-white mb-2 truncate";
  const cardText = "text-gray-600 dark:text-gray-400 mb-4 line-clamp-3"; // Truncate content
  const cardDate = "text-sm text-gray-500 dark:text-gray-500";
  const cardFooter =
    "flex items-center justify-start flex-wrap gap-1.5 p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700/50";

  // Button styles
  const baseButton =
    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-200";

  // Helper for Link component styling
  const linkButtonClass = (className) => `${baseButton} ${className}`;

  return (
    <div className={pageContainer}>
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          All Notes
        </h1>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            id="note-search"
            className={searchInput}
            type="search"
            autoComplete="off"
            placeholder="Search notes by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Notes Grid */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-2xl p-6 border border-gray-200 dark:border-gray-700">
          <div className={gridContainer}>
            {filteredData.length > 0 ? (
              filteredData.map((note) => (
                <div className={card} key={note._id}>
                  {/* Card Body */}
                  <div className={cardContent}>
                    <h3 className={cardTitle}>{note.title}</h3>
                    <p className={cardText}>{note.content}</p>
                    <div className={cardDate}>
                      {new Date(note.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric",
                      })}
                    </div>
                  </div>

                  {/* Card Footer with Actions */}
                  <div className={cardFooter}>
                    <Link
                      to={`/?notesId=${note._id}`}
                      className={linkButtonClass(
                        "bg-blue-600 text-white hover:bg-blue-700"
                      )}
                    >
                      <Edit size={16} />
                    </Link>
                    <Link
                      to={`/notes/${note._id}`}
                      className={linkButtonClass(
                        "bg-gray-500 text-white hover:bg-gray-600"
                      )}
                    >
                      <Eye size={16} />
                    </Link>
                    <button
                      onClick={() => handleCopy(note.content)}
                      className={linkButtonClass(
                        "bg-gray-500 text-white hover:bg-gray-600"
                      )}
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      onClick={() => handleShare(note)}
                      className={linkButtonClass(
                        "bg-gray-500 text-white hover:bg-gray-600"
                      )}
                    >
                      <Share2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(note._id)}
                      className={linkButtonClass(
                        "bg-red-600 text-white hover:bg-red-700"
                      )}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 dark:text-gray-400 md:col-span-2 text-center text-lg mt-8">
                {notes.length === 0
                  ? "You haven't created any notes yet."
                  : "No notes found for your search."}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notes;
