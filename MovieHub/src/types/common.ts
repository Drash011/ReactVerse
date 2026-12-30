
export interface Pagination {
  page: number;
  total_pages: number;
  total_results: number;
}

export interface APIError {
  status_code: number;
  status_message: string;
  success: boolean;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface Review {
  id: string;
  author: string;
  author_details: {
    name: string;
    username: string;
    avatar_path: string | null;
    rating: number | null;
  };
  content: string;
  created_at: string;
  url: string;
}
