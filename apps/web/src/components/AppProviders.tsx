'use client';
import { CommerceProvider } from '@/context/CommerceContext';
export default function AppProviders({ children }: { children: React.ReactNode }) { return <CommerceProvider>{children}</CommerceProvider>; }