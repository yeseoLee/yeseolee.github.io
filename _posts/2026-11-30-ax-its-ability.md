---
layout: post
title: 취업 준비생이 AX하는 이야기
date: 2026-11-30 14:11:30 +0900
categories:
- 생각
permalink: /posts/ax-its-ability/
description: 취업 준비의 반복 작업을 CLI AI 에이전트와 MCP로 자동화한 노션 문서 「AX, It's ability」를 소개하고, 어떻게 읽고 활용하면 좋을지 정리했다.
notion_url: https://weak-flute-1bf.notion.site/Pub-AX-It-s-ability-3fee050f481d804e9358caa83afb5865
notion_embed_url: ""
---

요즘 채용 공고를 보면 **AX 역량**, 그러니까 AI로 일하는 방식을 바꾸는 능력을 요구하는 곳이 많다. 그런데 막상 취업 준비를 하다 보면 이상한 점이 하나 있다. AX 역량을 증명하려고 공부하고 프로젝트를 하면서도, 정작 가장 반복적인 일인 **내 채용 준비**는 여전히 손으로 하고 있다는 것이다.

공채 시즌이 되면 지원서를 수십 건 쓴다. 그때마다 같은 인적사항, 학력, 경력, 자격증을 사이트마다 다른 입력 형식에 맞춰 다시 입력한다. 서류 결과와 필기·면접 일정은 메일과 채용 사이트에 흩어져 있고, 면접 준비도 회사마다 자기소개서를 기준으로 예상 질문을 새로 정리해야 한다. 하나하나는 단순하지만 쌓이면 꽤 많은 시간을 차지한다. 결국 **역량을 쌓고 자기소개서를 다듬는 데 써야 할 시간**이 줄어든다.

그래서 이 반복 작업을 AI 에이전트에게 맡기는 방법을 정리했다. 제목은 **「AX, It's ability」**다. AI를 쓰는 능력 자체가 하나의 역량이라는 뜻의 *AX is Ability*이면서, *AX 있어빌리티*로도 들리는 말장난이다.

{% include notion-embed.html url=page.notion_url embed_url=page.notion_embed_url title="[Pub] AX, It's ability" desc="Codex·Claude Code와 Notion·Chrome·Gmail MCP로 취업 준비의 반복 작업을 자동화하는 방법" %}

## 어떤 문서인가

핵심은 **CLI 기반 AI 에이전트**(Codex, Claude Code)에 **MCP**로 Notion, Chrome, Gmail을 연결해서, 정보를 찾고, 입력하고, 기록하는 일을 지시 한 번으로 처리하는 것이다.

웹 채팅형 AI로도 어느 정도는 할 수 있다. 하지만 채팅창은 내 브라우저나 폴더에 직접 접근하지 못한다. 결국 내가 정보를 복사해서 넘기고, 결과를 다시 붙여 넣는 중개자 역할을 계속해야 한다. CLI 에이전트는 로컬 파일과 명령어를 직접 다루고, MCP를 통해 외부 도구까지 연결되기 때문에 이 중개 과정을 줄일 수 있다.

문서는 세 가지 원칙을 바탕으로 한다.

1. **원천 정보는 한 곳에 둔다.** 인적사항, 경력 같은 정보는 Notion에 정리하고, 에이전트는 이를 읽기만 한다.
2. **시행착오를 쌓는다.** 작업이 끝날 때마다 실수와 추가 지시를 `AGENTS.md`에 기록한다. 반복할수록 지시가 짧아지고 결과가 안정된다.
3. **특정 AI 서비스에 묶이지 않는다.** 지침은 공통으로 관리하고 MCP 연결만 도구별로 맞춘다. Codex를 쓰다가 Claude Code로 바꿔도 같은 흐름을 이어 갈 수 있다.

문서에 자주 나오는 구성 요소는 다음 다섯 가지다.

| 구성 요소 | 역할 |
|---|---|
| Agent | 지시를 바탕으로 작업을 판단하고 실행 |
| `AGENTS.md` | 프로젝트의 공통 작업 지침 |
| Skill | 반복 작업의 절차를 묶어 재사용 |
| MCP | 외부 도구와 데이터 연결 |
| Permission | 도구 접근과 실행 권한 통제 |

## 어떻게 읽으면 좋을까

문서는 논문 형식(Abstract → Introduction → Background → Methodology → Conclusion → Appendix)으로 되어 있지만, 처음부터 끝까지 순서대로 읽을 필요는 없다. 상황에 맞게 골라 읽으면 된다.

### CLI가 처음이라면

1. **1. Introduction**에서 왜 CLI 에이전트인지 먼저 읽는다.
2. **2-1. CLI**에서 [WSL 설치](https://weak-flute-1bf.notion.site/406e050f481d8036ad09ca0214254e9b)와 [개발 환경 및 CLI Agent 설치](https://weak-flute-1bf.notion.site/41be050f481d812a8fd9feb0463119bf)를 따라 한다.
3. 도구 하나를 골라 01~04를 순서대로 읽는다.
   - Codex: [Basic Commands](https://weak-flute-1bf.notion.site/3fee050f481d80f2802ae4a224b33b34) → [Session](https://weak-flute-1bf.notion.site/3fee050f481d80989e51df7d21accc5f) → [Config & Permission](https://weak-flute-1bf.notion.site/41be050f481d8180936be864bfac4537) → [Skills, MCP](https://weak-flute-1bf.notion.site/3fee050f481d807f8ee3d5c824f57119)
   - Claude Code: [Basic Commands](https://weak-flute-1bf.notion.site/41be050f481d813eb63bd94939ebe1c9) → [Session](https://weak-flute-1bf.notion.site/41be050f481d8167a792ffd53bd3a6c3) → [Config & Permission](https://weak-flute-1bf.notion.site/41be050f481d8171b2bff42a4b291a92) → [Skills, MCP](https://weak-flute-1bf.notion.site/41be050f481d81d598c3da4b2c0bc0b7)
4. 3장의 사례 하나를 골라 직접 실행해 본다.

### CLI는 익숙하다면

2-1은 건너뛰고, 쓰는 도구의 **03. Config & Permission**과 **04. Skills, MCP**만 확인한 뒤 바로 3장으로 넘어가면 된다. 특히 MCP 연결과 권한 설정은 3장 사례를 실행하기 전에 꼭 맞춰 두는 것이 좋다.

### 이미 Skills와 MCP를 충분히 사용해봤다면

3장은 사례별로 독립되어 있다. 지금 필요한 것부터 골라 읽으면 된다.

| 지금 필요한 것 | 읽을 사례 |
|---|---|
| 지원할 회사와 직무를 조사해야 한다 | [01. 공고·기업·직무 리서치 자동화](https://weak-flute-1bf.notion.site/41ce050f481d8084a5eff32cb119492a) |
| 지원 현황과 일정이 메일에 흩어져 있다 | [02. Gmail + Notion DB로 지원 현황 트래킹](https://weak-flute-1bf.notion.site/41ce050f481d80afbc04ffdc4cd092d7) |
| 같은 정보를 지원서에 계속 입력하고 있다 | [03. Chrome-MCP로 입사지원서 작성 자동화](https://weak-flute-1bf.notion.site/414e050f481d802fb691c60788f1e7c7) |
| 자기소개서 초안을 잡아야 한다 | [04. 싱글 프롬프트와 멀티턴 대화로 자소서 작성하기](https://weak-flute-1bf.notion.site/420e050f481d8064bc47ee16da677777) |
| 작성한 서류를 스스로 점검하고 싶다 | [05. resume-review-skill로 서류 평가하기](https://weak-flute-1bf.notion.site/425e050f481d8064bdabdb247a015c73) |
| 자소서 기반 면접을 준비한다 | [06. Notion-MCP로 자소서 면접 준비](https://weak-flute-1bf.notion.site/41be050f481d80f384a3dee601b185dc) |
| 전공 면접을 준비한다 | [07. Notion-MCP로 전공 면접 준비](https://weak-flute-1bf.notion.site/41ce050f481d80a69790eddb1f636e15) |

이 중 대표 사례 두 가지를 소개한다.

#### 02. Gmail + Notion DB로 지원 현황 트래킹

지원 건이 수십 개로 늘어나면 어느 회사가 어느 전형에 있는지 놓치기 쉽다. 이 사례에서는 지원 현황을 **Notion DB 하나로 관리**하고, 에이전트가 **Gmail의 채용 메일을 읽어 DB를 갱신**한다. 서류 결과, 다음 전형 일정, 탈락 여부가 자동으로 반영되고, 결과 분포는 차트로 한눈에 볼 수 있다. 원하면 예약 작업으로 등록해 매일 아침 자동으로 갱신할 수도 있다.

<div class="figure-row">
  <figure>
    <img src="{{ '/assets/images/ax-its-ability/tracking-db.png' | relative_url }}" alt="Gmail 채용 메일로 갱신한 지원 현황 Notion DB" loading="lazy">
    <figcaption>메일로 갱신한 지원 현황 DB</figcaption>
  </figure>
  <figure>
    <img src="{{ '/assets/images/ax-its-ability/tracking-chart.png' | relative_url }}" alt="지원 결과 분포를 보여주는 도넛 차트" loading="lazy">
    <figcaption>결과 분포 차트 뷰</figcaption>
  </figure>
</div>

#### 03. Chrome-MCP로 입사지원서 작성 자동화

Notion에 정리해 둔 인적사항, 학력, 경력, 자격증을 에이전트가 읽고 **Chrome MCP로 채용 사이트의 지원서 폼을 직접 채운다.** 자기소개서 작성과 최종 제출은 하지 않고, 인증이나 증빙 업로드처럼 사람이 해야 하는 단계에서는 기다리도록 지시한다. 지원서 한 건을 마칠 때마다 시행착오를 `AGENTS.md`에 기록하기 때문에, 다음 지원은 더 짧은 지시문으로 시작할 수 있다.

<figure>
  <img src="{{ '/assets/images/ax-its-ability/apply-form-record.webp' | relative_url }}" alt="에이전트가 채용 사이트 지원서 폼을 자동으로 입력하는 화면 녹화" loading="lazy">
  <figcaption>예시 데이터로 지원서를 입력하는 모습. 녹화 후 배속한 영상으로, 실제 작업은 이보다 느리다.</figcaption>
</figure>

<figure>
  <img src="{{ '/assets/images/ax-its-ability/apply-chrome-mcp-log.png' | relative_url }}" alt="Chrome DevTools MCP로 공고 화면을 확인하며 작업하는 에이전트 로그" loading="lazy">
  <figcaption>에이전트가 공고 화면을 읽고 필수 자격 요건과 마감 시간을 확인하는 로그</figcaption>
</figure>

### 면접·코딩테스트 자료만 필요하다면

**5. Appendix**에 바로 쓸 수 있는 자료를 모아 두었다.

- **전공 면접:** [Computer Architecture](https://weak-flute-1bf.notion.site/41ce050f481d809aaa8efd5440b4fd4e), [Operating System](https://weak-flute-1bf.notion.site/41ce050f481d80279e4ff71f4ef6f2c7)
- **코딩 테스트:** [SQL 치트시트](https://weak-flute-1bf.notion.site/41ce050f481d80fd84e9f87f290fec81), [알고리즘 문제 유형 파악 및 꿀팁](https://weak-flute-1bf.notion.site/41ce050f481d805bbf49de38dfbfb4c3), [금융권](https://weak-flute-1bf.notion.site/41ce050f481d805e8407dfffbf638732)·[SI 대기업 1](https://weak-flute-1bf.notion.site/41ce050f481d80f1bd3fdfbcb6e34f6c)·[SI 대기업 2](https://weak-flute-1bf.notion.site/41ce050f481d80418291fcc7a4cd2f9c) 예상 문제
- **AI 역량검사:** [AI 면접 예상 문항](https://weak-flute-1bf.notion.site/425e050f481d80ae82f9dccfd176c9f6)

## 어떻게 사용하면 좋을까

아래 순서로 내 환경에 하나씩 옮겨 보는 것을 추천한다.

1. **Notion에 원천 정보부터 정리한다.** 인적사항, 학력, 경력, 자격증, 자기소개서를 한 곳에 모아 둔다. 에이전트가 참조할 단일 출처가 되기 때문에, 여기가 정리되어 있어야 이후 작업이 정확해진다.
2. **도구 하나를 고르고 MCP를 연결한다.** Notion부터 연결하고, 필요한 사례에 따라 Gmail과 Chrome을 추가한다.
3. **문서의 지시문을 그대로 실행해 본다.** 3장의 각 사례에는 실제로 사용한 지시문이 들어 있다. 처음에는 고치지 말고 그대로 실행해서 결과를 확인하는 편이 빠르다.
4. **시행착오는 `AGENTS.md`에 남긴다.** 에이전트가 잘못 입력하거나 다시 지시해야 했던 내용을 기록해 두면, 다음 작업부터는 같은 설명을 반복하지 않아도 된다.
5. **반복 작업은 Skill로 만든다.** 절차가 굳어진 작업은 Skill로 묶어 두면 짧은 지시 한 줄로 다시 실행할 수 있다.

### 주의할 점

- **최종 판단과 제출은 반드시 직접 한다.** 에이전트에게는 정보를 모으고 입력하는 역할까지만 맡기고, 제출 전에는 입력된 내용을 한 번 더 확인한다.
- **완전한 무인 자동화는 어렵다.** 채용 사이트마다 입력 방식이 다르고, 본인 인증이나 로그인 세션 문제로 중간에 직접 처리해야 하는 단계가 생긴다. 그러나 시행착오가 문서로 기록되는 구조라 점점 사람의 개입이 줄어든다.
- **현재 구성은 Notion에 많이 의존한다.** 원천 정보, 지원 현황, 면접 자료를 모두 Notion에 두기 때문이다. Notion을 쓰지 않는다면 Markdown 파일로 같은 구조를 만들어 참조하는 방식으로 바꿔 볼 수 있다.

## 마치며

이 문서의 목표는 거창한 자동화가 아니다. 반복 작업에 쓰던 시간을 **역량 개발과 자기소개서 작성**이라는 본질적인 일로 돌려놓는 것이다. 그리고 그 과정 자체가 면접에서 이야기할 수 있는 AX 경험이 된다.

아직 부족한 부분도 있다. 자동화 전후의 작업 시간이나 정확도를 정량적으로 측정하지 못했다. 직접 따라 해 보다가 막히는 부분이나 더 좋은 방법이 있다면 댓글로 알려 주면 좋겠다. 문서에 계속 반영하겠다.
