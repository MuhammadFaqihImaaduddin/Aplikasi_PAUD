import React, { useState, useRef, useEffect } from 'react';
import { KeyboardArrowDown } from '@mui/icons-material';

const CustomSelect = ({ options = [], value, onChange, name, placeholder, disabled = false }) => { // Tambah `name` dan `disabled`
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef(null);

    const selectedLabel = options.find(opt => opt.value === value)?.label || placeholder;

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);

    return (
        <div className="relative" ref={wrapperRef}>
            {/* Tombol utama yang terlihat seperti input */}
            <button
                type="button"
                onClick={() => !disabled && setIsOpen(!isOpen)}
                disabled={disabled} // Tambahkan atribut disabled
                className={`w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition flex justify-between items-center text-left ${disabled ? 'bg-gray-200 cursor-not-allowed' : ''}`} // Tambah gaya untuk disabled
            >
                <span className={value ? "text-gray-800" : "text-gray-400"}>{selectedLabel}</span>
                <KeyboardArrowDown className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Daftar opsi yang muncul/hilang */}
            {isOpen && !disabled && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                    <ul className="py-1 max-h-60 overflow-y-auto">
                        {options.map(option => (
                            <li
                                key={option.value}
                                onClick={() => {
                                    onChange({ target: { name: name, value: option.value } }); // Gunakan `name` dari prop
                                    setIsOpen(false);
                                }}
                                className="px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                            >
                                {option.label}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default CustomSelect;

