export interface IFeed {
    id: number;
    user: string;
    type: 'coffee' | 'achievement';
    timestamp: string;
    achievement?: string;
}