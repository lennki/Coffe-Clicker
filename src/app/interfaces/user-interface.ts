export interface IUser {
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  profile_text: string;
  birthday: Date;
  fav_coffee: string;
  profile_picture: string;
  created_at: Date;
  fav_coffee_id: number;
  coffee_count: number;
}