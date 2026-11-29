# 쿠팡 멤버십 이탈 분석 사이트 (가상 사례 데이터)

한림대학교 AI스마트워크 기말 과제 (`P5_membership_churn.csv` 분석 결과 시각화 웹 보고서)입니다.
별도의 빌드 도구(React, Vite, npm) 없이 **순수 HTML5 + CSS3 + Vanilla JS**로 구성된 정적 사이트이므로 폴더 내부 파일을 그대로 업로드해 배포할 수 있습니다.

## 폴더 구조

```text
├── index.html                  # 메인 단일 페이지 보고서
├── README.md                   # 프로젝트 안내 및 배포 가이드
├── css/
│   └── style.css               # 다크 네이비 & 골드 테마 스타일시트
├── js/
│   └── main.js                 # 스크롤 진행바, 100도트 그리드, 모달, 라이트박스, 앰비언트 사운드
├── motion/
│   └── index.html              # 30초 5장면 인터랙티브 모션 요약 (남성/여성 음성 전환 지원)
├── ebook/
│   └── index.html              # 6페이지 책 넘김 스타일 분석 보고서 e북
└── media/
    └── charts/
        ├── 01_days_churn.png   # 마지막 주문 후 경과일 구간별 이탈률 차트
        ├── 02_coupon_churn.png # 쿠폰 수령 금액 및 경쟁사 보유별 이탈률 차트
        ├── 03_type_index.png   # 8개 고객 유형별 이탈률 비교 차트
        └── 04_topn_capture.png # 위험 점수 상위 N% 선별 시 누적 포착률 차트
```

## GitHub & Netlify 배포 방법

1. 압축을 푼 뒤 위 파일 및 폴더들(`index.html`, `css`, `js`, `motion`, `ebook`, `media`, `README.md`)을 GitHub 저장소의 **최상위(루트)**에 업로드합니다.
2. Netlify에서 해당 GitHub 저장소를 연결합니다.
   - **Build command:** 비워둠
   - **Publish directory:** `.` (또는 비워둠)

---
작성자: 강다은 · 융합관광경영전공 · 20246601 / AI스마트워크 기말 과제
