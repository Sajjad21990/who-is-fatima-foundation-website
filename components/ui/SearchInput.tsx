'use client';

import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useEffect, useRef, useState } from 'react';

interface SearchInputProps {
    placeholder?: string;
    value?: string;
    onChange: (value: string) => void;
    className?: string;
    debounceMs?: number;
}

export default function SearchInput({
    placeholder = "Search...",
    value: controlledValue,
    onChange,
    className,
    debounceMs = 300
}: SearchInputProps) {
    const [localValue, setLocalValue] = useState('');
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

    return (
        <div className={`relative ${className}`}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
                type="search"
                aria-label={placeholder}
                value={controlledValue ?? localValue}
                onChange={(e) => {
                    const value = e.target.value;
                    if (controlledValue !== undefined) {
                        onChange(value);
                    } else {
                        setLocalValue(value);
                        if (timer.current) clearTimeout(timer.current);
                        timer.current = setTimeout(() => onChange(value), debounceMs);
                    }
                }}
                placeholder={placeholder}
                className="pl-9 bg-white"
            />
        </div>
    );
}
