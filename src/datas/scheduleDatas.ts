export interface BerthInfo {
  name: string;
  berths: string[];
}

export interface PortInfo {
  name: string;
  details: BerthInfo[];
}

export const portData: PortInfo[] = [
  {
    name: '여수항',
    details: [
      {
        name: '하포일반부두',
        berths: ['제1선석', '제2선석'],
      },
      {
        name: '율촌일반부두',
        berths: ['제1선석', '제2선석'],
      },
    ],
  },
  {
    name: '광양항(광양권)',
    details: [
      {
        name: '중마일반부두',
        berths: ['제1선석', '제2선석'],
      },
      {
        name: '제품부두',
        berths: ['제1선석'],
      },
    ],
  },
  {
    name: '광양항(여천권)',
    details: [
      {
        name: '컨테이너부두',
        berths: ['제1선석', '제2선석', '제3선석'],
      },
      {
        name: '자동차부두',
        berths: ['제1선석'],
      },
    ],
  },
];
