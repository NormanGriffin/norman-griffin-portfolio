export type MediaType = 'image' | 'video';

export interface WorkMedia {
  type: MediaType;
  src: string;
  alt?: string;
}

export interface Work {
  title: string;
  media: WorkMedia[];
}

export const works: Work[] = [
  {
    title: 'FantyBoo',
    media: [
      { type: 'image', src: '/projects/fantyboo/img-01.jpg', alt: 'FantyBoo 01' },
      { type: 'image', src: '/projects/fantyboo/img-02.jpg', alt: 'FantyBoo 02' },
      { type: 'image', src: '/projects/fantyboo/img-03.jpg', alt: 'FantyBoo 03' }
    ]
  },
  {
    title: 'Verdugo',
    media: [
      { type: 'image', src: '/projects/verdugo/img-01.jpg', alt: 'Verdugo 01' },
      { type: 'image', src: '/projects/verdugo/img-02.jpg', alt: 'Verdugo 02' }
    ]
  }
];
