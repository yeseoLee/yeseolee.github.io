---
layout: post
title: 취업 준비생이 AX하는 이야기
date: 2026-11-30 14:11:30 +0900
categories:
- 생각
permalink: /posts/ax-its-ability/
description: 취업 준비의 반복 작업을 CLI AI 에이전트와 MCP로 자동화한 노션 문서 「AX, It's ability」를 소개하고, 핵심 사례와 추천 방식을 정리했다.
image: /assets/images/ax-its-ability/apply-chrome-mcp-log.png
notion_url: https://weak-flute-1bf.notion.site/Pub-AX-It-s-ability-3fee050f481d804e9358caa83afb5865
notion_embed_url: ""
---

요즘 채용 공고를 보면 **AX 역량**, 그러니까 AI로 일하는 방식을 바꾸는 능력을 요구하는 곳이 많다. 그런데 막상 취업 준비를 하다 보면 이상한 점이 하나 있다. AX 역량을 증명하려고 공부하고 프로젝트를 하면서도, 정작 가장 반복적인 일인 **내 채용 준비**는 여전히 손으로 하고 있다는 것이다.

공채 시즌이 되면 지원서를 수십 건 쓴다. 그때마다 같은 인적사항, 학력, 경력, 자격증을 사이트마다 다른 입력 형식에 맞춰 다시 입력한다. 서류 결과와 필기·면접 일정은 메일과 채용 사이트에 흩어져 있고, 면접 준비도 회사마다 자기소개서를 기준으로 예상 질문을 새로 정리해야 한다. 하나하나는 단순하지만 쌓이면 꽤 많은 시간을 차지한다. 결국 **역량을 쌓고 자기소개서를 다듬는 데 써야 할 시간**이 줄어든다.

그래서 이 반복 작업을 **CLI 기반 AI 에이전트**(Codex, Claude Code)에게 맡기는 방법을 정리했다. 에이전트에 **MCP**로 Notion, Chrome, Gmail을 연결하면 정보를 찾고, 입력하고, 기록하는 일을 직접 처리할 수 있다. 제목은 **「AX, It's ability」**다. AI를 쓰는 능력 자체가 하나의 역량이라는 뜻의 *AX is Ability*이면서, *AX 있어빌리티*로도 들리는 말장난이다.

{% include notion-embed.html url=page.notion_url embed_url=page.notion_embed_url title="[Pub] AX, It's ability" desc="Codex·Claude Code와 Notion·Chrome·Gmail MCP로 취업 준비의 반복 작업을 자동화하는 방법" %}

## 핵심 사례

문서의 3장은 사례별로 독립되어 있다. 지금 필요한 것부터 골라 읽으면 된다.

| 지금 필요한 것 | 읽을 사례 |
|---|---|
| 지원할 회사와 직무를 조사해야 한다 | [01. Chrome-MCP로 공고·기업·직무 리서치 자동화](https://weak-flute-1bf.notion.site/41ce050f481d8084a5eff32cb119492a) |
| 같은 정보를 지원서에 계속 입력하고 있다 | [02. Chrome-MCP로 입사지원서 작성 자동화](https://weak-flute-1bf.notion.site/414e050f481d802fb691c60788f1e7c7) |
| 지원 현황과 일정이 메일에 흩어져 있다 | [03. Gmail + Notion DB로 지원 현황 트래킹](https://weak-flute-1bf.notion.site/41ce050f481d80afbc04ffdc4cd092d7) |
| 자기소개서 초안을 잡아야 한다 | [04. 싱글 프롬프트와 멀티턴 대화로 자소서 초안 작성하기](https://weak-flute-1bf.notion.site/420e050f481d8064bc47ee16da677777) |
| 자소서 기반 면접을 준비한다 | [05. Notion-MCP로 자소서 면접 준비](https://weak-flute-1bf.notion.site/41be050f481d80f384a3dee601b185dc) |
| 전공 면접을 준비한다 | [06. Notion-MCP로 전공 면접 준비](https://weak-flute-1bf.notion.site/41ce050f481d80a69790eddb1f636e15) |

이 중 대표 사례 두 가지를 소개한다.

### 02. Chrome-MCP로 입사지원서 작성 자동화

Notion에 정리해 둔 인적사항, 학력, 경력, 자격증을 에이전트가 읽고 **Chrome MCP로 채용 사이트의 지원서 폼을 직접 채운다.** 자기소개서 작성과 최종 제출은 하지 않고, 인증이나 증빙 업로드처럼 사람이 해야 하는 단계에서는 기다리도록 지시한다. 지원서 한 건을 마칠 때마다 시행착오를 `AGENTS.md`에 기록하기 때문에, 다음 지원은 더 짧은 지시문으로 시작할 수 있다.

<figure>
  <img src="{{ '/assets/images/ax-its-ability/apply-form-record.webp' | relative_url }}" alt="에이전트가 채용 사이트 지원서 폼을 자동으로 입력하는 화면 녹화">
  <figcaption>예시 데이터로 지원서를 입력하는 모습. 녹화 후 배속한 영상으로, 실제 작업은 이보다 느리다.</figcaption>
</figure>

<figure>
  <img decoding="async" src="{{ '/assets/images/ax-its-ability/apply-chrome-mcp-log.png' | relative_url }}" alt="Chrome DevTools MCP로 공고 화면을 확인하며 작업하는 에이전트 로그" loading="lazy">
  <figcaption>에이전트가 공고 화면을 읽고 필수 자격 요건과 마감 시간을 확인하는 로그</figcaption>
</figure>

### 03. Gmail + Notion DB로 지원 현황 트래킹

지원 건이 수십 개로 늘어나면 어느 회사가 어느 전형에 있는지 놓치기 쉽다. 이 사례에서는 지원 현황을 **Notion DB 하나로 관리**하고, 에이전트가 **Gmail의 채용 메일을 읽어 DB를 갱신**한다. 서류 결과, 다음 전형 일정, 탈락 여부가 자동으로 반영되고, 결과 분포는 차트로 한눈에 볼 수 있다. 원하면 예약 작업으로 등록해 매일 아침 자동으로 갱신할 수도 있다.

<div class="figure-row">
  <figure>
    <img decoding="async" src="{{ '/assets/images/ax-its-ability/tracking-db.png' | relative_url }}" alt="Gmail 채용 메일로 갱신한 지원 현황 Notion DB" loading="lazy">
    <figcaption>메일로 갱신한 지원 현황 DB</figcaption>
  </figure>
  <figure>
    <img decoding="async" src="{{ '/assets/images/ax-its-ability/tracking-chart.png' | relative_url }}" alt="지원 결과 분포를 보여주는 도넛 차트" loading="lazy">
    <figcaption>결과 분포 차트 뷰</figcaption>
  </figure>
</div>

## 추천 방식

아래 순서로 내 환경에 하나씩 옮겨 보는 것을 추천한다.

1. **Notion에 원천 정보부터 정리한다.** 인적사항, 학력, 경력, 자격증, 자기소개서를 한 곳에 모아 둔다. 에이전트가 참조할 단일 출처가 되기 때문에, 여기가 정리되어 있어야 이후 작업이 정확해진다.
2. **도구 하나를 고르고 MCP를 연결한다.** Notion부터 연결하고, 필요한 사례에 따라 Gmail과 Chrome을 추가한다. Chrome MCP는 [01번 사례](https://weak-flute-1bf.notion.site/41ce050f481d8084a5eff32cb119492a)에 Windows·WSL·macOS·Linux별 연결 방법을 정리해 두었다. 한 번 등록하면 리서치와 지원서 작성에 함께 쓸 수 있다.
3. **문서의 지시문을 그대로 실행해 본다.** 3장의 각 사례에는 실제로 사용한 지시문이 들어 있다. 처음에는 고치지 말고 그대로 실행해서 결과를 확인하는 편이 빠르다.
4. **시행착오는 `AGENTS.md`에 남긴다.** 에이전트가 잘못 입력하거나 다시 지시해야 했던 내용을 기록해 두면, 다음 작업부터는 같은 설명을 반복하지 않아도 된다.
5. **반복 작업은 Skill로 만든다.** 절차가 굳어진 작업은 Skill로 묶어 두면 짧은 지시 한 줄로 다시 실행할 수 있다.

## 마치며

이 문서의 목표는 거창한 자동화가 아니다. 반복 작업에 쓰던 시간을 **역량 개발과 자기소개서 작성**이라는 본질적인 일로 돌려놓는 것이다. 그리고 그 과정 자체가 면접에서 이야기할 수 있는 AX 경험이 된다.

아직 부족한 부분도 있다. 자동화 전후의 작업 시간이나 정확도를 정량적으로 측정하지 못했다. 직접 따라 해 보다가 막히는 부분이나 더 좋은 방법이 있다면 댓글로 알려 주면 좋겠다. 문서에 계속 반영하겠다.
