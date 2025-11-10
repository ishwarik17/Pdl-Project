// Shim for backward compatibility: re-export the new API client
// so any legacy imports of '@/api/base44Client' keep working.
import { api } from './client.js';

export const base44 = api;


