export interface Provider {
  name: string;
  logoUrl: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  authorId: string;
  provider: Provider;
  thumbnailUrl: string;
  rating: number;
  reviewCount: number;
  enrollmentCount: number;
  difficulty: string;
  durationText: string;
  skills: string[];
}
