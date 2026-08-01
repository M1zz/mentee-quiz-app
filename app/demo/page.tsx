'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { DIMS, DIM_NAMES, getFilterColor, getTypeByCode } from '@/lib/learningTypes';
import {
  MILESTONE,
  SECTIONS,
  TRAPS,
  estimateMinutes,
  estimateDifficulty,
  type Section,
  type Variant,
} from './milestone1';

const C = {
  bg: '#0a0a16', card: '#111127', cardBorder: '#1c1c3a',
  accent: '#6366f1', accent2: '#ec4899', accent3: '#10b981',
  text: '#e0e0f0', textDim: '#8888aa', textMute: '#555566', dark: '#0d0d1a',
};

const DEFAULT_CODE = 'TFIAD';

/* ------------------------------------------------------------------ */
/* 공통 조각                                                            */
/* ------------------------------------------------------------------ */

function PoleBadge({ letter, size = 'sm' }: { letter: string; size?: 'sm' | 'md' }) {
  const color = getFilterColor(letter);
  const dimIdx = DIMS.findIndex(d => d.left.code === letter || d.right.code === letter);
  const label = DIMS[dimIdx]
    ? (DIMS[dimIdx].left.code === letter ? DIMS[dimIdx].left.label : DIMS[dimIdx].right.label)
    : '';
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: size === 'md' ? '4px 10px' : '3px 8px',
      background: `${color}18`,
      border: `1px solid ${color}40`,
      color,
      borderRadius: 999,
      fontSize: size === 'md' ? 11 : 10,
      fontWeight: 700,
      whiteSpace: 'nowrap',
    }}>
      <span style={{ opacity: 0.75, fontWeight: 500 }}>{DIM_NAMES[dimIdx]}</span>
      {letter} {label}
    </span>
  );
}

function VariantBlock({ letter, variant, dense = false }: { letter: string; variant: Variant; dense?: boolean }) {
  const color = getFilterColor(letter);
  return (
    <div style={{
      background: C.dark,
      border: `1px solid ${C.cardBorder}`,
      borderLeft: `3px solid ${color}`,
      borderRadius: '0 12px 12px 0',
      padding: dense ? '12px 14px' : '14px 16px',
    }}>
      <div style={{ marginBottom: 8 }}>
        <PoleBadge letter={letter} />
      </div>
      <div style={{ fontSize: dense ? 13 : 14, fontWeight: 700, color: C.text, marginBottom: 6, lineHeight: 1.5 }}>
        {variant.title}
      </div>
      <p style={{ fontSize: 12.5, color: C.textDim, lineHeight: 1.75, margin: 0 }}>{variant.body}</p>
      {variant.items && (
        <ul style={{ margin: '10px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {variant.items.map((it, i) => (
            <li key={i} style={{ display: 'flex', gap: 8, fontSize: 12, color: C.textDim, lineHeight: 1.65 }}>
              <span style={{ color, flexShrink: 0 }}>▪</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 유형 선택기                                                          */
/* ------------------------------------------------------------------ */

function TypePicker({ code, setCode }: { code: string; setCode: (c: string) => void }) {
  const setPole = (pos: number, letter: string) => {
    const next = code.split('');
    next[pos] = letter;
    setCode(next.join(''));
  };

  return (
    <div style={{
      background: C.card,
      border: `1px solid ${C.cardBorder}`,
      borderRadius: 16,
      padding: '16px 18px',
      marginBottom: 16,
    }}>
      <div style={{ fontSize: 11, color: C.textMute, fontWeight: 700, letterSpacing: 0.5, marginBottom: 12 }}>
        내 성향을 바꿔보세요 — 커리큘럼이 즉시 달라집니다
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {DIMS.map((dim, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11, color: C.textMute, width: 52, flexShrink: 0 }}>{DIM_NAMES[i]}</span>
            <div style={{ display: 'flex', flex: 1, gap: 6 }}>
              {[dim.left, dim.right].map(pole => {
                const active = code[i] === pole.code;
                return (
                  <button
                    key={pole.code}
                    onClick={() => setPole(i, pole.code)}
                    style={{
                      flex: 1,
                      padding: '7px 8px',
                      fontSize: 12,
                      fontWeight: 700,
                      color: active ? '#fff' : pole.color,
                      background: active ? pole.color : `${pole.color}12`,
                      border: `1.5px solid ${active ? pole.color : `${pole.color}35`}`,
                      borderRadius: 9,
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                  >
                    {pole.code} <span style={{ fontWeight: 400, fontSize: 11, opacity: 0.85 }}>{pole.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 요약 헤더 (유형 + 시간 + 난이도)                                      */
/* ------------------------------------------------------------------ */

function TypeSummary({ code }: { code: string }) {
  const info = getTypeByCode(code);
  const minutes = estimateMinutes(code);
  const diff = estimateDifficulty(code);
  const baseMin = MILESTONE.baseMinutes;
  const delta = minutes - baseMin;

  return (
    <div style={{
      background: `linear-gradient(135deg, ${C.accent}12, ${C.accent2}10)`,
      border: `1px solid ${C.accent}35`,
      borderRadius: 16,
      padding: '18px',
      marginBottom: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
        <span style={{ fontSize: 34, lineHeight: 1 }}>{info?.emoji ?? '🧬'}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', gap: 3, marginBottom: 5 }}>
            {code.split('').map((l, i) => (
              <span key={i} style={{
                padding: '2px 6px',
                background: `${getFilterColor(l)}20`,
                color: getFilterColor(l),
                borderRadius: 5,
                fontSize: 11,
                fontWeight: 700,
              }}>{l}</span>
            ))}
          </div>
          <div style={{ fontSize: 15, fontWeight: 800, color: C.text }}>{info?.title ?? '알 수 없는 유형'}</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Stat label="예상 소요시간" value={`${minutes}분`} sub={delta === 0 ? '기본과 동일' : `기본 ${baseMin}분 ${delta > 0 ? '+' : ''}${delta}분`} />
        <Stat label="난이도" value={'⭐'.repeat(diff) + '☆'.repeat(5 - diff)} sub={diff === 1 ? '가볍게' : diff === 2 ? '집중 필요' : '오래 걸림'} />
        <Stat label="필요한 것" value={code[3] === 'C' ? '종이·펜 + 짝꿍' : '종이·펜 + AI'} sub={code[3] === 'C' ? '협력형' : '독립형'} />
      </div>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div style={{
      flex: '1 1 120px',
      background: C.dark,
      border: `1px solid ${C.cardBorder}`,
      borderRadius: 10,
      padding: '10px 12px',
    }}>
      <div style={{ fontSize: 10, color: C.textMute, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 2 }}>{value}</div>
      <div style={{ fontSize: 10, color: C.textMute }}>{sub}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 개인화 섹션 카드                                                      */
/* ------------------------------------------------------------------ */

function SectionCard({ section, code, index }: { section: Section; code: string; index: number }) {
  const [showOriginal, setShowOriginal] = useState(false);
  const drivers = section.layers.map(l => code[l.dim]);

  return (
    <div style={{
      background: C.card,
      border: `1px solid ${C.cardBorder}`,
      borderRadius: 16,
      padding: '18px',
      marginBottom: 14,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
        <span style={{ fontSize: 22, lineHeight: 1.2 }}>{section.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 10, color: C.textMute, marginBottom: 3 }}>STEP {index + 1}</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: C.text, lineHeight: 1.4 }}>{section.title}</div>
        </div>
      </div>

      {/* 이 섹션을 바꾼 성향 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
        <span style={{ fontSize: 10, color: C.textMute, alignSelf: 'center' }}>바뀐 이유 →</span>
        {drivers.map((l, i) => <PoleBadge key={i} letter={l} />)}
      </div>

      {/* 원본 토글 */}
      <button
        onClick={() => setShowOriginal(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          fontSize: 11, color: C.textMute, marginBottom: showOriginal ? 8 : 12,
        }}
      >
        📄 원본 커리큘럼 {showOriginal ? '숨기기 ▲' : '보기 ▼'}
      </button>
      {showOriginal && (
        <div style={{
          background: '#00000040',
          border: `1px dashed ${C.cardBorder}`,
          borderRadius: 10,
          padding: '10px 12px',
          fontSize: 12,
          color: C.textMute,
          lineHeight: 1.7,
          marginBottom: 12,
        }}>
          {section.original}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {section.layers.map((layer, i) => {
          const letter = code[layer.dim];
          const variant = layer.variants[letter];
          if (!variant) return null;
          return <VariantBlock key={i} letter={letter} variant={variant} />;
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 차원별 비교 뷰                                                        */
/* ------------------------------------------------------------------ */

function CompareView({ dimIdx }: { dimIdx: number }) {
  const dim = DIMS[dimIdx];
  const affected = SECTIONS.filter(s => s.layers.some(l => l.dim === dimIdx));

  return (
    <div>
      <div style={{
        background: C.card,
        border: `1px solid ${C.cardBorder}`,
        borderRadius: 16,
        padding: '16px 18px',
        marginBottom: 14,
      }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 6 }}>
          {DIM_NAMES[dimIdx]} 차원 하나만 바꿨을 때
        </div>
        <p style={{ fontSize: 12, color: C.textDim, lineHeight: 1.7, margin: 0 }}>
          나머지 4개 성향은 그대로 두고 이 차원만 뒤집으면, 전체 {SECTIONS.length}개 섹션 중{' '}
          <strong style={{ color: C.accent }}>{affected.length}개</strong>의 지시가 바뀝니다.
        </p>
      </div>

      {affected.map(section => (
        <div key={section.id} style={{
          background: C.card,
          border: `1px solid ${C.cardBorder}`,
          borderRadius: 16,
          padding: '16px 18px',
          marginBottom: 14,
        }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginBottom: 12 }}>
            {section.icon} {section.title}
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 10,
          }}>
            {[dim.left.code, dim.right.code].map(letter => {
              const layer = section.layers.find(l => l.dim === dimIdx)!;
              const variant = layer.variants[letter];
              return variant ? <VariantBlock key={letter} letter={letter} variant={variant} dense /> : null;
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 공통 블록 (모든 유형 동일)                                            */
/* ------------------------------------------------------------------ */

function CommonBlock({ title, tag, items }: { title: string; tag: string; items: string[] }) {
  return (
    <div style={{
      background: C.dark,
      border: `1px dashed ${C.cardBorder}`,
      borderRadius: 16,
      padding: '16px 18px',
      marginBottom: 14,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 800, color: C.text }}>{title}</span>
        <span style={{
          fontSize: 10, color: C.textMute, background: C.card,
          border: `1px solid ${C.cardBorder}`, borderRadius: 999, padding: '2px 8px',
        }}>{tag}</span>
      </div>
      <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
        {items.map((it, i) => (
          <li key={i} style={{ display: 'flex', gap: 8, fontSize: 12.5, color: C.textDim, lineHeight: 1.7 }}>
            <span style={{ color: C.textMute, flexShrink: 0 }}>{i + 1}.</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 페이지                                                              */
/* ------------------------------------------------------------------ */

export default function DemoPage() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [mode, setMode] = useState<'personal' | 'compare'>('personal');
  const [compareDim, setCompareDim] = useState(0);

  // 퀴즈 결과에서 넘어온 경우 ?code=TFIAD 를 반영
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('code');
    if (q && getTypeByCode(q.toUpperCase())) setCode(q.toUpperCase());
  }, []);

  const changedBlocks = useMemo(
    () => SECTIONS.reduce((n, s) => n + s.layers.length, 0),
    []
  );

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
        position: 'sticky', top: 0, zIndex: 100,
        background: `${C.bg}ee`, backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${C.cardBorder}`,
        padding: '14px 20px',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <Link href="/" style={{
          color: C.textDim, fontSize: 13, textDecoration: 'none',
          padding: '6px 12px', background: C.dark, borderRadius: 8,
          border: `1px solid ${C.cardBorder}`, flexShrink: 0,
        }}>← 홈</Link>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <span style={{ fontSize: 15, fontWeight: 700 }}>🧪 개인화 학습 데모</span>
        </div>
        <Link href="/types" style={{
          color: C.textDim, fontSize: 13, textDecoration: 'none',
          padding: '6px 12px', background: C.dark, borderRadius: 8,
          border: `1px solid ${C.cardBorder}`, flexShrink: 0,
        }}>유형 사전</Link>
      </div>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '24px 16px 0' }}>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 11, color: C.accent, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>
            MILESTONE {MILESTONE.no}
          </div>
          <h1 style={{
            fontSize: 24, fontWeight: 800, margin: '0 0 10px',
            background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            {MILESTONE.title}
          </h1>
          <p style={{ fontSize: 13, color: C.textDim, lineHeight: 1.7, margin: '0 auto', maxWidth: 560 }}>
            {MILESTONE.goal}
          </p>
          <div style={{
            marginTop: 14, display: 'inline-block',
            background: C.card, border: `1px solid ${C.cardBorder}`,
            borderRadius: 999, padding: '7px 16px', fontSize: 12, color: C.textDim,
          }}>
            같은 회차, <strong style={{ color: C.accent }}>32가지</strong> 학습 경험 ·
            성향에 따라 <strong style={{ color: C.accent2 }}>{changedBlocks}개</strong> 블록이 교체됩니다
          </div>
        </div>

        {/* Mode tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {([['personal', '🎯 내 유형으로 보기'], ['compare', '⚖️ 차원별 비교']] as const).map(([m, label]) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                flex: 1, padding: '11px 12px', fontSize: 13, fontWeight: 700,
                color: mode === m ? '#fff' : C.textDim,
                background: mode === m ? C.accent : C.card,
                border: `1px solid ${mode === m ? C.accent : C.cardBorder}`,
                borderRadius: 12, cursor: 'pointer', transition: 'all 0.15s',
              }}
            >{label}</button>
          ))}
        </div>

        {mode === 'personal' ? (
          <>
            <TypePicker code={code} setCode={setCode} />
            <TypeSummary code={code} />

            {/* 모두 동일한 부분 */}
            <CommonBlock
              title="🧠 이번 주의 발견 포인트"
              tag="모든 유형 동일"
              items={[
                '컴퓨터는 글자 그대로 받아들인다 — "접어"라고 하면 접긴 하는데 어떻게 접을지는 모른다',
                '알아서 채워넣지 않는다 — 사람은 대충 접어주지만 컴퓨터는 멈춘다',
                '순서가 결과를 바꾼다 — "물 끓여" → "물 담아"는 물도 없이 끓이려다 망가진다',
              ]}
            />

            {/* 개인화 섹션 */}
            {SECTIONS.map((s, i) => (
              <SectionCard key={s.id} section={s} code={code} index={i} />
            ))}

            {/* 함정 */}
            <div style={{
              background: C.card,
              border: `1px solid #ef444440`,
              borderRadius: 16,
              padding: '18px',
              marginBottom: 14,
            }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#ef4444', marginBottom: 4 }}>
                🚨 이 유형이 1회차에서 빠지기 쉬운 함정
              </div>
              <p style={{ fontSize: 11, color: C.textMute, margin: '0 0 12px' }}>
                5가지 성향마다 하나씩 — 미리 알고 있으면 절반은 피할 수 있습니다
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {code.split('').map((letter, i) => {
                  const t = TRAPS[letter];
                  if (!t) return null;
                  return (
                    <div key={i} style={{
                      background: C.dark,
                      border: `1px solid ${C.cardBorder}`,
                      borderRadius: 10,
                      padding: '10px 12px',
                    }}>
                      <div style={{ marginBottom: 6 }}><PoleBadge letter={letter} /></div>
                      <div style={{ fontSize: 12.5, color: C.text, lineHeight: 1.6, marginBottom: 5 }}>
                        ⚠️ {t.trap}
                      </div>
                      <div style={{ fontSize: 12, color: C.accent3, lineHeight: 1.6 }}>
                        ✓ {t.fix}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 마무리 공통 */}
            <CommonBlock
              title="📌 이번 주 핵심 정리"
              tag="모든 유형 동일"
              items={[
                '컴퓨터는 글자 그대로 받아들인다',
                '내가 쓰지 않은 건 하지 않는다',
                '순서가 결과를 바꾼다',
                '"당연한 것"을 말로 풀어내는 연습이 프로그래밍의 시작',
              ]}
            />

            <div style={{
              background: `linear-gradient(135deg, ${C.accent}10, transparent)`,
              border: `1px solid ${C.cardBorder}`,
              borderRadius: 16,
              padding: '16px 18px',
              marginBottom: 20,
            }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 8 }}>
                🔜 다음 주 예고 — Milestone 2. 문제 쪼개기
              </div>
              <p style={{ fontSize: 12.5, color: C.textDim, lineHeight: 1.75, margin: 0 }}>
                "세수하기"를 한 줄로 쓸 수 있을까요? 없죠. 그럼 얼마나 잘게 쪼개야 할까요? 다음 주에 그 기준을 배웁니다.
                <br />
                <strong style={{ color: C.accent2 }}>미션 1에서 쓴 명령문은 꼭 보관하세요.</strong> 다음 주에 그대로 다시 씁니다. 📄
              </p>
            </div>
          </>
        ) : (
          <>
            {/* 차원 선택 */}
            <div style={{
              background: C.card,
              border: `1px solid ${C.cardBorder}`,
              borderRadius: 16,
              padding: '16px 18px',
              marginBottom: 16,
            }}>
              <div style={{ fontSize: 11, color: C.textMute, fontWeight: 700, marginBottom: 10 }}>
                비교할 차원을 고르세요
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {DIMS.map((dim, i) => {
                  const active = compareDim === i;
                  return (
                    <button
                      key={i}
                      onClick={() => setCompareDim(i)}
                      style={{
                        padding: '8px 13px', fontSize: 12, fontWeight: 700,
                        color: active ? '#fff' : C.textDim,
                        background: active ? C.accent : C.dark,
                        border: `1px solid ${active ? C.accent : C.cardBorder}`,
                        borderRadius: 10, cursor: 'pointer', transition: 'all 0.15s',
                      }}
                    >
                      {DIM_NAMES[i]}{' '}
                      <span style={{ opacity: 0.8, fontWeight: 500 }}>
                        {dim.left.code}↔{dim.right.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <CompareView dimIdx={compareDim} />
          </>
        )}

        {/* 설계 노트 */}
        <DesignNote />
      </div>
    </div>
  );
}

function DesignNote() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginTop: 32, borderTop: `1px solid ${C.cardBorder}`, paddingTop: 20 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          marginBottom: open ? 14 : 0,
        }}
      >
        <span style={{ fontSize: 12, color: C.textMute, fontWeight: 600 }}>
          🛠 이 개인화는 어떻게 만들어졌나 {open ? '▲' : '▼'}
        </span>
      </button>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p style={{ fontSize: 12, color: C.textDim, lineHeight: 1.8, margin: 0 }}>
            커리큘럼 한 회차를 <strong style={{ color: C.text }}>“원본(모두 동일)” + “차원별 교체 블록”</strong>으로 나눠 정의했습니다.
            32가지 유형별로 원고를 32벌 쓰는 게 아니라, 5개 차원 × 2극 = <strong style={{ color: C.text }}>10벌의 블록</strong>만 쓰면
            조합으로 32가지 경험이 만들어집니다.
          </p>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
            {[
              ['학습방식 T↔P', '개념을 먼저 줄 것인가, 실패를 먼저 겪게 할 것인가 — 도입부와 미션 2의 접근법이 바뀝니다'],
              ['진행속도 F↔S', '분량·타이머·다듬기 횟수, 그리고 "여기까지면 통과"의 기준선이 바뀝니다'],
              ['동기부여 I↔E', '회고를 혼자 노트에 쓰게 할 것인가, 밖에 내놓고 확인받게 할 것인가'],
              ['문제해결 A↔C', 'AI를 로봇으로 세울 것인가, 사람과 역할을 교대할 것인가 — 검증 루프의 상대가 바뀝니다'],
              ['성장방향 D↔W', '한 명령서를 v3까지 팔 것인가, 세 주제를 각 1회씩 훑을 것인가'],
            ].map(([k, v], i) => (
              <li key={i} style={{
                background: C.card, border: `1px solid ${C.cardBorder}`,
                borderRadius: 10, padding: '10px 12px',
              }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: C.accent, marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: 11.5, color: C.textDim, lineHeight: 1.6 }}>{v}</div>
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 11, color: C.textMute, lineHeight: 1.7, margin: '4px 0 0' }}>
            * 학습 목표(“컴퓨터는 글자 그대로 받아들인다”)와 다음 주로 넘기는 산출물(명령서)은 모든 유형에서 동일합니다.
            개인화되는 건 <strong>도달하는 경로</strong>지 도착지가 아닙니다.
          </p>
        </div>
      )}
    </div>
  );
}
