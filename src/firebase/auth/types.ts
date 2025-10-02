export interface UserProfile {
    id: string;
    email?: string;
    displayName?: string;
    photoURL?: string;
    roles?: ('admin' | 'user')[];
}
