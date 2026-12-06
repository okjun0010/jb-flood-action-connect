# Johor Bahru Flood Action Connect

> **부제:** From Flood Warning to Local Action  
> **성격:** 서울대학교 *Smart City & Digital Transformation* 기말발표용 시뮬레이션 웹 프로토타입  
> **주의:** `SIMULATION ONLY — No real alerts are sent` (실제 재난경보·외부 기관 시스템·메시지 발송과 연결되지 않은 시연 전용 프로토타입입니다.)

---

## 1. 프로젝트 개요

**Johor Bahru Flood Action Connect**는 새로운 국가 재난경보 체계를 처음부터 새로 구축하자는 제안이 아니라, 말레이시아 및 조호르바루(Johor Bahru)의 **기존 홍수 모니터링(SAIFON), 국가 재난 조기경보 채널(MySiren), 공식 대피소 정보(MyDIMS / JKM)**와 **주민의 실제 지역 행동** 사이를 연결하는 보완적 지역 안내 서비스 프로토타입입니다.

발표 시연에서는 파일럿 후보 예시 지역인 **Sungai Chat area**에 집중호우(Heavy rainfall)와 일시적 만조(High tide)가 겹쳐 배수가 지연되는 가상 상황을 가정하고, 아래 5단계 흐름을 직관적으로 보여줍니다.

1. **Monitor (위험 감지):** SAIFON 강우·수위 및 만조(High tide) 가상 데이터 확인
2. **Warn (국가 경보):** 기존 국가 CBS 경보 채널인 **MySiren** 알림 시뮬레이션 확인 (별도 권한 기관 운영 흐름)
3. **Verify (지역 운영자 검토):** JBIOCC 등 후보 운영 거점 담당자가 영향 구역·기상/조위·대피소 상태를 확인 후 지역 안내 승인
4. **Guide (WhatsApp 지역 안내):** 사전 수신 동의(Opt-in) 주민에게만 WhatsApp 형태의 지역 맞춤 행동 안내 및 대피소 링크 전달
5. **Respond (주민 행동 및 대피소 확인):** 주민이 개방 여부·최근 확인 시각이 포함된 대피소 정보(또는 미확인 시 공식 채널 확인 안내)와 안전 수칙 확인

---

## 2. 실행 방법

외부 API 키, 데이터베이스, 백엔드 서버나 별도 계정 없이 브라우저에서 바로 동작합니다.

### 사전 요구사항
- Node.js 18 이상 및 `npm`

### 설치 및 개발 서버 실행

```bash
cd jb-flood-action-connect
npm install
npm run dev
```

- 기본 접속 주소: `http://localhost:5173`
- `vite.config.js`에 `host: true`가 설정되어 있어, 발표장 노트북과 스마트폰이 **동일한 Wi-Fi(또는 핫스팟)**에 연결되어 있다면 터미널에 출력되는 `Network: http://<노트북-IP>:5173` 주소로 실제 스마트폰에서도 접속해 반응형 화면을 시연할 수 있습니다.

### 정적 프로덕션 빌드 및 미리보기 (선택)

```bash
npm run build
npm run preview
```

---

## 3. 코드 구조

요구사항에 맞춰 시나리오 데이터, 상태 제어, 각 시연 화면 컴포넌트를 명확히 분리했습니다.

```text
jb-flood-action-connect/
├── index.html                           # 문서 메타데이터 및 진입 HTML
├── vite.config.js                       # Vite 개발 서버 설정 (포트 5173, LAN 접속 허용)
└── src/
    ├── main.jsx                         # React 루트 마운트
    ├── index.css                        # 반응형 디자인 시스템 및 전체 스타일시트 (Vanilla CSS)
    ├── App.jsx                          # 상단 컨트롤 바 + 좌우 분할 워크스페이스 + 아키텍처 전환
    ├── data/
    │   └── scenarioData.js              # 모든 가상 시나리오·배경 설명·아키텍처 데이터 정의
    ├── state/
    │   └── useDemoController.js         # 단계(Step 0~5), 자동 재생, 수신 동의/대피소 토글 상태 관리
    └── components/
        ├── PresenterControlBar.jsx      # 상단 시뮬레이션 배너, 단계 이동, 자동재생, Reset, 조건 토글
        ├── OperatorPanel.jsx            # 좌측 지역 운영 및 시나리오 설명 화면 (Step 0~5)
        ├── MobileSimulator.jsx          # 우측 가상 주민 스마트폰 프레임 래퍼
        ├── NationalAlertView.jsx        # Step 2: MySiren 국가 경보(CBS) 시뮬레이션 화면
        ├── WhatsAppView.jsx             # Step 4: WhatsApp 스타일 지역 안내 및 미동의 비교 화면
        ├── ShelterView.jsx              # Step 5: 가상 대피소 현황 및 정보 미확인(Unavailable) 화면
        └── ArchitectureView.jsx         # 기존 시스템 ↔ 제안 조정 계층 ↔ 전달 채널 시각적 아키텍처
```

---

## 4. 발표 중 추천 시연 순서

1. **초기 화면 (Step 0):** 프로젝트 제목, `Monitor → Warn → Verify → Guide → Respond` 전체 흐름과 우측 가상 모바일 대기 화면을 소개합니다.
2. **단계별 수동 시연 (`Start Demo` 클릭):**
   - **Step 1 (Monitor):** Sungai Chat 지역의 집중호우 + 만조(장기 해수면 상승이 아닌 일시적 조위 상승으로 인한 배수 지연) 가상 시나리오를 설명합니다.
   - **Step 2 (Warn):** `Show National Alert`를 눌러 우측 휴대전화에 나타나는 **MySiren 시뮬레이션 알림**을 보여주고, 우리 서비스가 MySiren을 제어하지 않으며 별도의 권한 있는 국가 체계로 작동함을 강조합니다.
   - **Step 3 (Verify):** 지역 운영 담당자가 구역, 강우·조위, 대피소 정보, 확인 시각을 검토한 뒤 `Approve Local Guidance`를 누릅니다.
   - **Step 4 (Guide):** 승인 직후 가상 모바일 화면에 나타나는 **WhatsApp 스타일 지역 안내 메시지**와 `Safety Guidance`, `Emergency Contact` 버튼을 시연합니다.
   - **Step 5 (Respond):** `View Shelter Information`을 눌러 개방/폐쇄 여부가 구분된 가상 대피소(`Shelter A`, `Shelter B`)와 하단 검증 주의 문구를 보여줍니다.
3. **핵심 비교 토글 시연 (질의응답 또는 강조 포인트):**
   - 상단 **`WhatsApp Opt-in: OFF`** 클릭 → MySiren(CBS)은 사전 동의 없이 수신되지만, WhatsApp 안내는 동의하지 않은 주민에게 발송되지 않음(`Resident has not opted in to WhatsApp guidance`)을 대조해 보여줍니다.
   - 상단 **`Shelter Data: Unavailable`** 클릭 → 임의의 대피소 이름을 노출하지 않고 공식 재난정보 서비스 확인을 안내하는 안전 폴백 화면을 보여줍니다.
   - 상단 **`Architecture` 탭** 클릭 → 기존 데이터/시스템, 제안하는 지역 조정 역할, 그리고 분리된 MySiren / WhatsApp 전달 구조를 한눈에 정리합니다.
   - **`Play Full Demo`** 또는 **`Reset`**으로 전체 흐름을 빠르게 재시연할 수 있습니다 (자동 재생 시 운영자 승인은 `Operator approval: simulated`로 명시됨).

---

## 5. 프로토타입 한계 및 시뮬레이션 원칙

- 실제 **MySiren, SAIFON, JBIOCC, MBJB, JKM, MyDIMS, WhatsApp** 시스템과 연결되어 있지 않습니다.
- 실제 CBS 재난문자, SMS, WhatsApp 메시지를 발송하지 않으며, 사용자의 위치 정보나 전화번호를 수집하지 않습니다.
- 표시되는 강우·하천 수위·조위·대피소 개방 상태는 모두 발표용 가상 데이터이며, 검증되지 않은 예측 정확도·선행시간 수치나 실제 주소·좌표·경로 안전 보장을 포함하지 않습니다.

---

## 6. 실제 운영 서비스로 발전시키기 위해 추가로 필요한 사항

본 프로토타입을 실제 공공 서비스로 구현·운영하기 위해서는 기술 개발 외에도 다음과 같은 제도적·운영적 선결 과제가 필요합니다.

1. **기관 간 데이터 접근 및 연계 협의 (Governance & Data Sharing)**
   - SAIFON(현장 강우·수위·CCTV), JPS/METMalaysia 기상·수문 정보, 조위(Tide) 데이터를 JBIOCC 등 지역 운영 거점에서 조회·활용하기 위한 기관 간 공식 협약(MoU) 및 표준 데이터 인터페이스 마련.
   - 국가 경보(MySiren) 발령 여부를 지역 운영 거점이 신속히 인지·확인할 수 있는 공식 상황 공유 절차 수립 (MySiren 자체의 발령 권한과 지역 안내 승인 권한의 명확한 역할 분담 포함).
2. **공식 대피소 정보(JKM / MyDIMS) 실시간 갱신 및 검증 절차**
   - 실제 대피소 개방·수용 가능 여부는 현장 준비 상태에 따라 수시로 변동되므로, JKM / MyDIMS의 공식 상태값과 최종 확인 시각(Last verified timestamp)을 동기화하는 절차 및 데이터 지연·누락 시 폴백(Fallback) 기준 수립.
3. **표준 운영 절차(SOP) 및 담당자 승인 체계 구축**
   - 어떤 기상·수위·경보 조건에서 지역 추가 안내 초안을 생성하고, 어느 부서/담당자가 최종 문안을 검토·승인(Human-in-the-loop)할지에 대한 명확한 기관 내 SOP 및 책임 체계 정의.
4. **주민 사전 수신 동의(Opt-in) 및 개인정보 보호 체계**
   - 관심 행정구역(예: Sungai Chat 등) 기반 수신 등록/해지(Opt-in / Opt-out) 절차, 전화번호 등 개인정보 암호화 보관, 말레이시아 개인정보보호 관련 법령 및 공공기관 보안 기준 준수.
5. **WhatsApp Business Platform 도입 및 비용·신뢰성 검토**
   - 공식 인증 발신 프로필 확보, 재난 안내용 메시지 템플릿 사전 심사, 대량 동시 발송 처리량(Throughput) 및 메시지 발송 비용 예산 확보, 다국어(말레이어·영어·중국어·타밀어 등) 템플릿 운영 방안 검토.
