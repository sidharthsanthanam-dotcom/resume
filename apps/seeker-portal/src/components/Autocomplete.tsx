"use client";

import { useState, useRef, useEffect } from "react";
import { AlertCircle, Check, ChevronDown, Search } from "lucide-react";

interface AutocompleteProps {
  label: string;
  icon?: React.ElementType;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  allowCustom?: boolean;
}

export default function Autocomplete({
  label,
  icon: Icon,
  required = true,
  value,
  onChange,
  options,
  placeholder = "Select or search...",
  allowCustom = false,
}: AutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  const isEmpty = required && !value.trim();

  const filteredOptions = options.filter((opt) =>
    opt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={wrapperRef}>
      <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
        {Icon && <Icon className="w-4 h-4 text-slate-500" />}
        {label}
        {required && <span className="text-red-400 text-xs">*</span>}
      </label>
      
      <div
        className={`w-full flex items-center justify-between bg-white/[0.04] border rounded-lg px-4 py-2.5 text-sm text-white cursor-pointer input-glow transition-all ${
          isEmpty ? "border-red-500/30" : "border-white/10 hover:border-indigo-500/30"
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={value ? "text-white" : "text-slate-500"}>
          {value || placeholder}
        </span>
        <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </div>
      
      {isEmpty && !isOpen && (
        <p className="text-red-400/80 text-xs mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> Required
        </p>
      )}

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="p-2 border-b border-white/5 sticky top-0 bg-[#1a1a2e] flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-500 ml-1" />
            <input
              type="text"
              autoFocus
              className="w-full bg-transparent border-none outline-none text-sm text-white placeholder-slate-500 p-1"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          
          <div className="max-h-60 overflow-y-auto p-1 custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <div
                  key={opt}
                  className={`flex items-center justify-between px-3 py-2 text-sm rounded-lg cursor-pointer transition-colors ${
                    value === opt
                      ? "bg-indigo-500/20 text-indigo-300"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                  onClick={() => {
                    onChange(opt);
                    setIsOpen(false);
                    setSearchTerm("");
                  }}
                >
                  {opt}
                  {value === opt && <Check className="w-4 h-4" />}
                </div>
              ))
            ) : (
              <div className="px-3 py-4 text-sm text-center text-slate-500">
                {allowCustom ? (
                  <button
                    className="text-indigo-400 hover:text-indigo-300"
                    onClick={() => {
                      if (searchTerm) {
                        onChange(searchTerm);
                        setIsOpen(false);
                        setSearchTerm("");
                      }
                    }}
                  >
                    Use "{searchTerm}"
                  </button>
                ) : (
                  "No results found"
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
