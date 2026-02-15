
export interface BibleBook {
  id: string;
  name: string;
  category: string;
  testament: 'AT' | 'NT';
}

export interface DevotionalSection {
  id: string;
  title: string;
  content: string;
  icon: string;
}

export interface DevotionalDay {
  id: string;
  title: string;
  verse: string;
  sections: DevotionalSection[];
}
