export interface Content {
  id: string;
  title: string;
  type: 'video' | 'article';
  thumbnail: string;
  views: number;
  datePublished: string;
  status: 'published' | 'draft';
}

export interface ContentResponse {
  contents: {
    data: Content[];
  };
}

export interface DetailedContent {
  id: string;
  type: 'video' | 'article';
  title: string;
  description: string;
  thumbnail: string;
  thumbnail_url: string;
  status: 'draft' | 'published';
  is_paid: boolean;
  price: string;
  file_url?: string;
  file_full_url?: string;
  article_content?: string;
  created_at: string;
  updated_at: string;
}