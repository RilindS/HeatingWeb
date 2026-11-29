import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// react-router v7 expects these globals, which the jsdom test environment lacks.
Object.assign(global, { TextEncoder, TextDecoder });
window.scrollTo = jest.fn();
