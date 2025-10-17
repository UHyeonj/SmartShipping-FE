export interface BerthInfo {
  name: string;
  berths: string[];
}

export interface PortInfo {
  name: string;
  details: BerthInfo[];
}

// API 응답 관련 타입들
export interface ScheduleItem {
  no: number;
  id: string;
  vesselName: string;
  type: '입항' | '출항';
  time: string;
  eta: string;
  etd: string;
}

export interface TimeTableWrapper {
  date: string;
  items: ScheduleItem[];
}

export interface ScheduleResult {
  scheduleId: string;
  portName: string;
  pierName: string;
  berthName: string;
  startDt: string;
  endDt: string;
  timeTableWrappers: TimeTableWrapper[];
}

export interface ScheduleApiResponse {
  code: string;
  message: string;
  result: ScheduleResult;
  isSuccess: boolean;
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

export const times: string[] = [
  '00:00',
  '01:00',
  '02:00',
  '03:00',
  '04:00',
  '05:00',
  '06:00',
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
  '23:00',
  '24:00',
];

export const portExample: ScheduleApiResponse = {
  code: 'COMMON_200',
  message: '성공입니다.',
  result: {
    scheduleId: '68ecf8000309ed22e5d6d3b3',
    portName: '여수',
    pierName: '여수신항 제3부두',
    berthName: '제1선석',
    startDt: '2025-09-26',
    endDt: '2025-10-04',
    timeTableWrappers: [
      {
        date: '2025-09-27',
        items: [
          {
            no: 1,
            id: '03da3e4c-bba9-4be3-b74a-d2f3dc45139b',
            vesselName: 'HMM DREAM',
            type: '입항',
            time: '08:00',
            eta: '2025-09-27 08:00',
            etd: '2025-09-29 12:00',
          },
        ],
      },
      {
        date: '2025-09-29',
        items: [
          {
            no: 1,
            id: '03da3e4c-bba9-4be3-b74a-d2f3dc45139b',
            vesselName: 'HMM DREAM',
            type: '출항',
            time: '12:00',
            eta: '2025-09-27 08:00',
            etd: '2025-09-29 12:00',
          },
          {
            no: 3,
            id: '84e809d1-d8e8-4cbc-98ec-ae8eee3e3fe4',
            vesselName: 'EVER GLORY',
            type: '입항',
            time: '12:00',
            eta: '2025-09-29 12:00',
            etd: '2025-10-01 13:00',
          },
        ],
      },
      {
        date: '2025-10-01',
        items: [
          {
            no: 3,
            id: '84e809d1-d8e8-4cbc-98ec-ae8eee3e3fe4',
            vesselName: 'EVER GLORY',
            type: '출항',
            time: '13:00',
            eta: '2025-09-29 12:00',
            etd: '2025-10-01 13:00',
          },
          {
            no: 4,
            id: '72d2bf6b-29e8-49bb-bc72-7c093436965d',
            vesselName: 'MOL INFINITY',
            type: '입항',
            time: '13:00',
            eta: '2025-10-01 13:00',
            etd: '2025-10-03 15:00',
          },
        ],
      },
      {
        date: '2025-10-03',
        items: [
          {
            no: 4,
            id: '72d2bf6b-29e8-49bb-bc72-7c093436965d',
            vesselName: 'MOL INFINITY',
            type: '출항',
            time: '15:00',
            eta: '2025-10-01 13:00',
            etd: '2025-10-03 15:00',
          },
          {
            no: 7,
            id: '1e3d950b-936c-4b61-bfb8-fb257b939206',
            vesselName: 'MAERSK VALOR',
            type: '입항',
            time: '15:00',
            eta: '2025-10-03 15:00',
            etd: '2025-10-05 19:00',
          },
        ],
      },
      {
        date: '2025-10-05',
        items: [
          {
            no: 7,
            id: '1e3d950b-936c-4b61-bfb8-fb257b939206',
            vesselName: 'MAERSK VALOR',
            type: '출항',
            time: '19:00',
            eta: '2025-10-03 15:00',
            etd: '2025-10-05 19:00',
          },
          {
            no: 12,
            id: '203a1ee2-a12c-40b1-b2ca-6e43732578cf',
            vesselName: 'CMA CGM UNITY',
            type: '입항',
            time: '19:00',
            eta: '2025-10-05 19:00',
            etd: '2025-10-08 03:00',
          },
        ],
      },
      {
        date: '2025-10-08',
        items: [
          {
            no: 12,
            id: '203a1ee2-a12c-40b1-b2ca-6e43732578cf',
            vesselName: 'CMA CGM UNITY',
            type: '출항',
            time: '03:00',
            eta: '2025-10-05 19:00',
            etd: '2025-10-08 03:00',
          },
        ],
      },
    ],
  },
  isSuccess: true,
};
