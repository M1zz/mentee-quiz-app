'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ALL_TYPES, DIMS, DIM_NAMES, getFilterColor, type TypeEntry } from '@/lib/learningTypes';

const C = {
  bg: '#0a0a16', card: '#111127', cardBorder: '#1c1c3a',
  accent: '#6366f1', accent2: '#ec4899', accent3: '#10b981',
  text: '#e0e0f0', textDim: '#8888aa', textMute: '#555566', dark: '#0d0d1a',
};

function CodeBadge({ code }: { code: string }) {
  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {code.split('').map((letter, i) => {
        const color = getFilterColor(letter);
        return (
          <span key={i} style={{
            display: 'inline-block',
            padding: '2px 6px',
            background: `${color}20`,
            color,
            borderRadius: 5,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 0.5,
          }}>{letter}</span>
        );
      })}
    </div>
  );
}

function TypeCard({ type }: { type: TypeEntry }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      onClick={() => setExpanded(e => !e)}
      style={{
        background: C.card,
        border: `1px solid ${expanded ? C.accent + '60' : C.cardBorder}`,
        borderRadius: 16,
        padding: '18px 16px',
        cursor: 'pointer',
        transition: 'border-color 0.2s, transform 0.15s, box-shadow 0.2s',
        transform: expanded ? 'scale(1.01)' : 'scale(1)',
        boxShadow: expanded ? `0 4px 24px ${C.accent}20` : 'none',
      }}
      onMouseEnter={e => { if (!expanded) (e.currentTarget as HTMLElement).style.borderColor = C.accent + '40'; }}
      onMouseLeave={e => { if (!expanded) (e.currentTarget as HTMLElement).style.borderColor = C.cardBorder; }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 10 }}>
        <span style={{ fontSize: 28, lineHeight: 1 }}>{type.emoji}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{type.title}</span>
            <span style={{ fontSize: 10, color: C.textMute }}>{expanded ? '▲' : '▼'}</span>
          </div>
          <CodeBadge code={type.code} />
        </div>
      </div>

      {/* Description */}
      <p style={{ fontSize: 12, color: C.textDim, lineHeight: 1.65, margin: '0 0 0', }}>{type.desc}</p>

      {/* Expanded */}
      {expanded && (
        <div style={{ marginTop: 14, borderTop: `1px solid ${C.cardBorder}`, paddingTop: 14 }}>
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.accent3, marginBottom: 6 }}>✦ 강점</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {type.strengths.map((s, i) => (
                <span key={i} style={{ padding: '3px 9px', background: `${C.accent3}15`, color: C.accent3, borderRadius: 6, fontSize: 11, fontWeight: 500 }}>{s}</span>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#ef4444', marginBottom: 6 }}>✦ 주의점</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {type.weaknesses.map((w, i) => (
                <span key={i} style={{ padding: '3px 9px', background: '#ef444415', color: '#ef4444', borderRadius: 6, fontSize: 11, fontWeight: 500 }}>{w}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TypesPage() {
  const [activeFilters, setActiveFilters] = useState<Record<number, string | null>>({
    0: null, 1: null, 2: null, 3: null, 4: null,
  });
  const [search, setSearch] = useState('');

  const toggleFilter = (pos: number, code: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [pos]: prev[pos] === code ? null : code,
    }));
  };

  const filtered = ALL_TYPES.filter(t => {
    const matchFilters = Object.entries(activeFilters).every(([posStr, letter]) => {
      if (!letter) return true;
      return t.code[parseInt(posStr)] === letter;
    });
    const q = search.toLowerCase();
    const matchSearch = !q || t.code.toLowerCase().includes(q) || t.title.includes(q) || t.desc.includes(q);
    return matchFilters && matchSearch;
  });

  const activeFilterCount = Object.values(activeFilters).filter(Boolean).length;

  return (
    <div style={{
      minHeight: '100vh',
      background: C.bg,
      color: C.text,
      fontFamily: "'Pretendard', sans-serif",
      padding: '0 0 60px',
    }}>
      {/* Top bar */}
      <div style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: `${C.bg}ee`,
        backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${C.cardBorder}`,
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}>
        <Link href="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          color: C.textDim,
          fontSize: 13,
          textDecoration: 'none',
          padding: '6px 12px',
          background: C.dark,
          borderRadius: 8,
          border: `1px solid ${C.cardBorder}`,
          flexShrink: 0,
        }}>
          ← 홈
        </Link>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>🧬 32가지 유형 사전</span>
        </div>
        <div style={{ flexShrink: 0, fontSize: 12, color: C.textMute, minWidth: 60, textAlign: 'right' }}>
          {filtered.length} / 32
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px 0' }}>

        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h1 style={{
            fontSize: 22,
            fontWeight: 800,
            margin: '0 0 8px',
            background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            학습 유형 전체 보기
          </h1>
          <p style={{ fontSize: 13, color: C.textDim, margin: 0 }}>
            5가지 차원 × 2가지 성향 = <strong style={{ color: C.accent }}>32가지</strong> 고유 유형
          </p>
        </div>

        {/* Dimension guide */}
        <div style={{
          background: C.card,
          border: `1px solid ${C.cardBorder}`,
          borderRadius: 16,
          padding: '16px 18px',
          marginBottom: 20,
        }}>
          <div style={{ fontSize: 11, color: C.textMute, marginBottom: 12, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>
            코드 읽는 법 — 예: T F I A D
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {DIMS.map((dim, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                background: C.dark,
                borderRadius: 8,
                padding: '6px 10px',
                fontSize: 11,
              }}>
                <span style={{ color: C.textMute, fontWeight: 600 }}>{i + 1}. {DIM_NAMES[i]}</span>
                <span style={{ color: dim.left.color, fontWeight: 700 }}>{dim.left.code}</span>
                <span style={{ color: C.textMute }}>↔</span>
                <span style={{ color: dim.right.color, fontWeight: 700 }}>{dim.right.code}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div style={{
          background: C.card,
          border: `1px solid ${C.cardBorder}`,
          borderRadius: 16,
          padding: '16px 18px',
          marginBottom: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.textDim }}>필터</span>
            {activeFilterCount > 0 && (
              <button
                onClick={() => setActiveFilters({ 0: null, 1: null, 2: null, 3: null, 4: null })}
                style={{
                  fontSize: 11,
                  color: C.accent2,
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '2px 6px',
                }}
              >
                초기화 ✕
              </button>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {DIMS.map((dim, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11, color: C.textMute, width: 52, flexShrink: 0 }}>{DIM_NAMES[i]}</span>
                {[dim.left, dim.right].map(({ code, label, color }) => {
                  const active = activeFilters[i] === code;
                  return (
                    <button
                      key={code}
                      onClick={() => toggleFilter(i, code)}
                      style={{
                        padding: '5px 12px',
                        fontSize: 12,
                        fontWeight: 600,
                        color: active ? '#fff' : color,
                        background: active ? color : `${color}15`,
                        border: `1.5px solid ${active ? color : `${color}40`}`,
                        borderRadius: 8,
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                      }}
                    >
                      {code} <span style={{ fontWeight: 400, fontSize: 10, opacity: 0.8 }}>{label}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Search */}
        <div style={{ marginBottom: 20, position: 'relative' }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 14, color: C.textMute }}>🔍</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="유형 코드, 이름, 특성으로 검색..."
            style={{
              width: '100%',
              padding: '12px 16px 12px 40px',
              fontSize: 14,
              background: C.card,
              border: `1.5px solid ${search ? C.accent + '80' : C.cardBorder}`,
              borderRadius: 12,
              color: C.text,
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'border-color 0.2s',
            }}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              style={{
                position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', color: C.textMute, cursor: 'pointer', fontSize: 16,
              }}
            >✕</button>
          )}
        </div>

        {/* Results count */}
        {(activeFilterCount > 0 || search) && (
          <div style={{ fontSize: 12, color: C.textDim, marginBottom: 14, textAlign: 'center' }}>
            {filtered.length === 0 ? '조건에 맞는 유형이 없습니다' : `${filtered.length}가지 유형이 검색되었습니다`}
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: C.textMute }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔎</div>
            <p style={{ fontSize: 14 }}>조건에 맞는 유형이 없어요</p>
            <button
              onClick={() => { setActiveFilters({ 0: null, 1: null, 2: null, 3: null, 4: null }); setSearch(''); }}
              style={{ marginTop: 12, padding: '10px 20px', background: C.accent, color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}
            >
              필터 초기화
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 12,
          }}>
            {filtered.map(t => (
              <TypeCard key={t.code} type={t} />
            ))}
          </div>
        )}

        {/* Research basis */}
        <ResearchBasis />
      </div>
    </div>
  );
}

function ResearchBasis() {
  const [open, setOpen] = useState(false);

  const refs = [
    {
      dim: '학습방식 (T ↔ P)',
      dimColor: '#6366f1',
      items: [
        { label: 'Kolb, D. A. (1984)', desc: '경험학습 이론 — 학습자가 추상적 개념화(이론)와 구체적 경험(실전) 중 어느 쪽으로 지식을 습득하는지 구분', source: 'Prentice-Hall' },
        { label: 'Honey & Mumford (1986)', desc: 'Kolb 이론을 확장한 학습 스타일 질문지 — Theorist(이론가) vs Pragmatist(실용가)로 직접 매핑', source: 'The Manual of Learning Styles' },
      ],
    },
    {
      dim: '진행속도 (F ↔ S)',
      dimColor: '#ef4444',
      items: [
        { label: 'Bloom, B. S. (1968)', desc: '완전학습 이론 — 학습자가 다음 단계로 넘어가기 전 80–90% 숙달 기준에 도달하는 데 필요한 시간이 개인마다 다름', source: 'Evaluation Comment, 1(2)' },
        { label: 'Carroll, J. B. (1963)', desc: '학습 모델 — 적성을 "학습에 필요한 시간"으로 재정의. 완전학습을 위해 필요 시간만큼 투자하는 유형(S)과 80% 수준에서 진도를 높이는 유형(F)의 이론적 근거', source: 'Teachers College Record, 64' },
      ],
    },
    {
      dim: '동기부여 (I ↔ E)',
      dimColor: '#8b5cf6',
      items: [
        { label: 'Deci & Ryan (1985 / 2000)', desc: '자기결정이론(SDT) — 내적 동기(호기심·즐거움)와 외적 동기(보상·인정)를 학문적으로 정의한 가장 많이 인용되는 동기 이론(5만 회+ 인용)', source: 'American Psychologist, 55(1)' },
        { label: 'Ryan & Deci (2000)', desc: '외적 보상이 내적 동기를 오히려 저하시킬 수 있다는 "구축 효과"를 실증', source: 'Contemporary Educational Psychology, 25(1)' },
      ],
    },
    {
      dim: '문제해결 (A ↔ C)',
      dimColor: '#0ea5e9',
      items: [
        { label: 'Johnson & Johnson (1989 / 2009)', desc: '사회적 상호의존 이론 — 1,200건 이상의 연구로 협력적 학습(C)과 개인 독립 학습(A) 간 차이를 체계화', source: 'Educational Researcher, 38(5)' },
        { label: 'Witkin et al. (1977)', desc: '장 독립성-의존성(Field Independence) — 독립적으로 문제를 해결하는 유형(A)과 사회적 맥락에 의존하는 유형(C)의 인지 스타일 연구', source: 'Review of Educational Research, 47(1)' },
      ],
    },
    {
      dim: '성장방향 (D ↔ W)',
      dimColor: '#14b8a6',
      items: [
        { label: 'Ericsson, Krampe & Tesch-Römer (1993)', desc: '의도적 수련(Deliberate Practice) — 한 분야의 전문성은 집중된 반복 수련으로만 형성된다는 실증 연구. 전문가(D) 성향의 학문적 근거 (1만 1천 회+ 인용)', source: 'Psychological Review, 100(3)' },
        { label: 'Guest (1991) / Brown (2010)', desc: 'T자형 인재 모델 — 하나의 분야를 깊이 파는 전문성(세로축)과 다양한 분야에 걸친 넓은 이해(가로축)를 동시에 가진 인재상으로 개발자 커리어 논의에 가장 널리 쓰임', source: 'The Independent / IDEO' },
      ],
    },
  ];

  return (
    <div style={{ marginTop: 48, borderTop: `1px solid ${C.cardBorder}`, paddingTop: 24 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          marginBottom: open ? 20 : 0,
        }}
      >
        <span style={{ fontSize: 12, color: C.textMute }}>📎</span>
        <span style={{ fontSize: 12, color: C.textMute, fontWeight: 600 }}>연구 기반 — 이 유형 분류는 추측이 아닙니다</span>
        <span style={{ fontSize: 10, color: C.textMute, marginLeft: 2 }}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ fontSize: 11, color: C.textMute, lineHeight: 1.7, margin: '0 0 4px' }}>
            5가지 차원은 각각 교육심리학 및 인지과학 분야의 독립적인 연구 전통에 기반합니다.
          </p>
          {refs.map((r) => (
            <div key={r.dim} style={{
              background: C.card,
              border: `1px solid ${C.cardBorder}`,
              borderLeft: `3px solid ${r.dimColor}`,
              borderRadius: '0 12px 12px 0',
              padding: '12px 14px',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: r.dimColor, marginBottom: 8 }}>{r.dim}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {r.items.map((item, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: C.textDim, marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: 11, color: C.textMute, lineHeight: 1.6 }}>{item.desc}</div>
                    <div style={{ fontSize: 10, color: C.textMute, marginTop: 2, opacity: 0.7 }}>— {item.source}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p style={{ fontSize: 10, color: C.textMute, lineHeight: 1.6, margin: '4px 0 0' }}>
            * 이 진단 도구는 위 연구들의 구성 개념을 개발자 학습 맥락에 맞게 재구성한 것으로, 원 연구들의 공식 검사 도구가 아닙니다.
          </p>
        </div>
      )}
    </div>
  );
}
