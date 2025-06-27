export interface IAchievement {
    user_id: string;
    achievement_id: number;
    title: string;
    description: string;
    created_at: string; // Timestamp von Supabase
}