export interface Unit {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'pdf' | 'material' | 'download';
  completed: boolean;
  fileUrl?: string;  
  htmlUrl?: string; 
}

export interface Module {
  id: string;
  title: string;
  units: Unit[];
}