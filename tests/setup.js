import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

// Manually mock localStorage if it's undefined
if (typeof window !== 'undefined' && !window.localStorage) {
    Object.defineProperty(window, 'localStorage', {
        value: {
            getItem: vi.fn(),
            setItem: vi.fn(),
            clear: vi.fn(),
            removeItem: vi.fn(),
            length: 0,
        },
        writable: true
    });
}

// Optional: Force a clear if it exists but is behaving badly
beforeEach(() => {
    try {
        window.localStorage.clear();
    } catch (e) {
        // Fallback for Node environments without storage
        global.localStorage = { clear: () => {} };
    }
});

afterEach(() => {
    cleanup();
})