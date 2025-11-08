// CopyButton.jsx

import React, { useState, useEffect } from "react";
import { Copy, Check } from "lucide-react";
import toast from "react-hot-toast";

const CopyButton = ({ textToCopy }) => {
  const [copied, setCopied] = useState(false);
  const [disabled, setDisabled] = useState(false);

  // ... (useEffect logic remains the same)
  useEffect(() => {
    if (!textToCopy || !textToCopy.trim()) {
      setDisabled(true);
    } else if (!copied) {
      setDisabled(false);
    }
  }, [textToCopy, copied]);

  const handleCopy = () => {
    // ... (handleCopy logic remains the same)
    if (disabled) return;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setDisabled(true);
    toast.success("Copied to clipboard!");

    setTimeout(() => {
      setCopied(false);
      setDisabled(false);
    }, 3000); // 3 seconds cooldown
  };

  // --- Updated Classes ---
  const buttonClasses = `p-2 rounded-md bg-transparent text-gray-700 dark:text-gray-200 transition 
    ${
      disabled
        ? "opacity-40 cursor-not-allowed"
        : "hover:bg-gray-200 dark:hover:bg-gray-600 cursor-pointer"
    }`;

  return (
    <button
      onClick={handleCopy}
      disabled={disabled}
      className={buttonClasses} // Use the updated classes
      aria-label="Copy"
    >
      {copied ? <Check size={18} /> : <Copy size={18} />}
    </button>
  );
};

export default CopyButton;
