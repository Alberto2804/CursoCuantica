export interface Unit {
  id: string;
  title: string;
  duration: string;
  type: 'reading' | 'slides' | 'video';
  fileUrl: string;
  completed: boolean;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  units: Unit[];
}