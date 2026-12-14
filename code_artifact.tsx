import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  Download,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Network,
  ListTree,
  Star,
  Calendar,
  FileText,
  Check,
  X,
  ChevronRight,
  ChevronDown,
  Sparkles,
  FolderPlus,
  Search
} from 'lucide-react';

// 초기 마인드맵 데이터 (손글씨 이미지 내용을 4개의 상위 카테고리로 그룹화하여 구성)
const INITIAL_MINDMAP_DATA = {
  id: 'root',
  text: '동계 방학',
  note: '알차고 후회 없는 겨울방학 계획 세우기',
  tag: '목표',
  important: false,
  color: 'slate',
  children: [
    {
      id: 'cat-it',
      text: '개발 & IT 역량',
      note: '자격증 취득, 학원 수강 및 기술 블로그 기록으로 전공 역량 강화',
      tag: '핵심 역량',
      important: false,
      color: 'blue',
      children: [
        {
          id: 'node-cert',
          text: '자격증',
          note: '방학 중 취득 목표 IT 자격증',
          tag: '',
          important: false,
          color: 'blue',
          children: [
            {
              id: 'node-aws',
              text: 'AWS',
              note: '클라우드 인프라 구축 및 실습',
              tag: '',
              important: false,
              color: 'blue',
              children: [
                {
                  id: 'node-aws-proj',
                  text: '할 수 있는 플젝',
                  note: 'AWS 기반 토이 프로젝트 기획 및 배포',
                  tag: '실습',
                  important: false,
                  color: 'blue',
                  children: []
                }
              ]
            },
            {
              id: 'node-linux',
              text: '리눅스마스터 1급',
              note: '접수: 1.26 ~ 2.06 / 시험일: 3.14(토)',
              tag: '1.26~2.06 | 3.14(토)',
              important: true,
              color: 'blue',
              children: [
                {
                  id: 'node-linux-lib',
                  text: '경기도서관, 한밭도서관 학습',
                  note: '기출문제 및 개념서 정리 (목표 분량: 100p.)',
                  tag: '100p.',
                  important: false,
                  color: 'blue',
                  children: []
                }
              ]
            }
          ]
        },
        {
          id: 'node-academy',
          text: '컴퓨터 학원',
          note: '실무 기술 습득 및 커리큘럼 완주',
          tag: '',
          important: false,
          color: 'blue',
          children: []
        },
        {
          id: 'node-blog',
          text: '기술블로그 작성',
          note: '배운 내용과 트러블슈팅 과정 꾸준히 아카이빙',
          tag: '기록',
          important: false,
          color: 'blue',
          children: []
        }
      ]
    },
    {
      id: 'cat-lang',
      text: '어학 & 자기계발',
      note: '공인어학성적 달성 및 독서를 통한 내면 성장',
      tag: '스펙 & 교양',
      important: false,
      color: 'emerald',
      children: [
        {
          id: 'node-eng',
          text: '영어',
          note: '어학 점수 취득 및 영어 회화 감각 유지',
          tag: '',
          important: false,
          color: 'emerald',
          children: [
            {
              id: 'node-toeic',
              text: '토익 (목표: 900)',
              note: '목표 점수 900점 이상 달성',
              tag: '목표 900',
              important: true,
              color: 'emerald',
              children: [
                {
                  id: 'node-toeic-rev',
                  text: '복습',
                  note: '오답노트 및 단어 암기 철저히',
                  tag: '',
                  important: false,
                  color: 'emerald',
                  children: []
                },
                {
                  id: 'node-toeic-aca',
                  text: '학원',
                  note: '현장 강의 출석 및 스터디 참여',
                  tag: '',
                  important: false,
                  color: 'emerald',
                  children: []
                },
                {
                  id: 'node-toeic-lec',
                  text: '인강',
                  note: '부족한 파트 인터넷 강의 보충',
                  tag: '',
                  important: false,
                  color: 'emerald',
                  children: []
                }
              ]
            },
            {
              id: 'node-toefl',
              text: '토플, 토스',
              note: '스피킹 및 아카데믹 영어 대비',
              tag: '',
              important: false,
              color: 'emerald',
              children: [
                {
                  id: 'node-ai-eng',
                  text: '제미나이 AI 예약으로, 챗지피티로 90일 영어공부',
                  note: 'AI 툴을 활용한 매일 90일 영어 회화/작문 루틴',
                  tag: 'AI 활용 90일',
                  important: false,
                  color: 'emerald',
                  children: []
                }
              ]
            }
          ]
        },
        {
          id: 'node-reading',
          text: '책읽기',
          note: '전공 서적 외 인문/교양 도서 독서',
          tag: '독서',
          important: false,
          color: 'emerald',
          children: []
        }
      ]
    },
    {
      id: 'cat-work',
      text: '경제 활동 & 알바',
      note: '방학 중 생활비 및 여행 경비 마련',
      tag: '수입 창출',
      important: false,
      color: 'amber',
      children: [
        {
          id: 'node-alba',
          text: '알바',
          note: '근무 일정 조율 및 체력 관리',
          tag: '',
          important: false,
          color: 'amber',
          children: [
            {
              id: 'node-weekend',
              text: '주말일 (근무 스케줄)',
              note: '파트타임 근무 세부 일정',
              tag: '',
              important: false,
              color: 'amber',
              children: [
                {
                  id: 'node-buffet',
                  text: '뷔페',
                  note: '주 5일 근무 (10:00 ~ 15:00)',
                  tag: '주5 | 10~15',
                  important: false,
                  color: 'amber',
                  children: []
                },
                {
                  id: 'node-coupang',
                  text: '프레시즈(쿠팡)',
                  note: '주 2일 (목, 금) 오후 근무 (14:00 ~ 20:00)',
                  tag: '주2(목,금) | 14~20',
                  important: true,
                  color: 'amber',
                  children: []
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'cat-leisure',
      text: '여가 & 휴식',
      note: '학업과 알바 사이 재충전을 위한 힐링 활동',
      tag: '리프레시',
      important: false,
      color: 'rose',
      children: [
        {
          id: 'node-play',
          text: '놀기 / 볼거리',
          note: '겨울방학 버킷리스트',
          tag: '',
          important: false,
          color: 'rose',
          children: [
            {
              id: 'node-ski',
              text: '스키',
              note: '겨울 시즌 스키장 방문',
              tag: '겨울 스포츠',
              important: false,
              color: 'rose',
              children: []
            },
            {
              id: 'node-japan',
              text: '일본',
              note: '일본 여행 계획 및 맛집 탐방',
              tag: '해외여행',
              important: false,
              color: 'rose',
              children: []
            },
            {
              id: 'node-gf',
              text: '여친',
              note: '여자친구와 데이트 및 추억 만들기',
              tag: '데이트',
              important: false,
              color: 'rose',
              children: []
            }
          ]
        }
      ]
    }
  ]
};

// 카테고리별 색상 팔레트 정의
const COLOR_THEMES = {
  slate: {
    name: '기본 (슬레이트)',
    bg: 'bg-slate-900',
    border: 'border-slate-700',
    text: 'text-white',
    lightBg: 'bg-slate-100',
    lightBorder: 'border-slate-300',
    lightText: 'text-slate-800',
    badge: 'bg-slate-700 text-slate-100',
    stroke: '#334155',
    dot: 'bg-slate-600'
  },
  blue: {
    name: '블루 (IT/개발)',
    bg: 'bg-blue-600',
    border: 'border-blue-500',
    text: 'text-white',
    lightBg: 'bg-blue-50/95',
    lightBorder: 'border-blue-300',
    lightText: 'text-blue-950',
    badge: 'bg-blue-100 text-blue-800 border-blue-200',
    stroke: '#3b82f6',
    dot: 'bg-blue-500'
  },
  emerald: {
    name: '에메랄드 (어학/성장)',
    bg: 'bg-emerald-600',
    border: 'border-emerald-500',
    text: 'text-white',
    lightBg: 'bg-emerald-50/95',
    lightBorder: 'border-emerald-300',
    lightText: 'text-emerald-950',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    stroke: '#10b981',
    dot: 'bg-emerald-500'
  },
  amber: {
    name: '앰버 (경제/알바)',
    bg: 'bg-amber-500',
    border: 'border-amber-400',
    text: 'text-white',
    lightBg: 'bg-amber-50/95',
    lightBorder: 'border-amber-300',
    lightText: 'text-amber-950',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    stroke: '#f59e0b',
    dot: 'bg-amber-500'
  },
  rose: {
    name: '로즈 (여가/휴식)',
    bg: 'bg-rose-500',
    border: 'border-rose-400',
    text: 'text-white',
    lightBg: 'bg-rose-50/95',
    lightBorder: 'border-rose-300',
    lightText: 'text-rose-950',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    stroke: '#f43f5e',
    dot: 'bg-rose-500'
  },
  purple: {
    name: '퍼플 (기타/창의)',
    bg: 'bg-purple-600',
    border: 'border-purple-500',
    text: 'text-white',
    lightBg: 'bg-purple-50/95',
    lightBorder: 'border-purple-300',
    lightText: 'text-purple-950',
    badge: 'bg-purple-100 text-purple-800 border-purple-200',
    stroke: '#9333ea',
    dot: 'bg-purple-500'
  }
};

const STORAGE_KEY = 'winter_break_mindmap_v1';

// 트리 탐색 및 조작 헬퍼 함수들
const findNodeById = (node, id) => {
  if (node.id === id) return node;
  if (!node.children) return null;
  for (const child of node.children) {
    const found = findNodeById(child, id);
    if (found) return found;
  }
  return null;
};

const updateNodeInTree = (node, id, updater) => {
  if (node.id === id) {
    return updater(node);
  }
  if (!node.children) return node;
  return {
    ...node,
    children: node.children.map((child) => updateNodeInTree(child, id, updater))
  };
};

const addChildToNode = (node, parentId, newChild) => {
  if (node.id === parentId) {
    return {
      ...node,
      children: [...(node.children || []), newChild]
    };
  }
  if (!node.children) return node;
  return {
    ...node,
    children: node.children.map((child) => addChildToNode(child, parentId, newChild))
  };
};

const deleteNodeFromTree = (node, targetId) => {
  if (!node.children) return node;
  return {
    ...node,
    children: node.children
      .filter((child) => child.id !== targetId)
      .map((child) => deleteNodeFromTree(child, targetId))
  };
};

// 마인드맵 좌우 균형 레이아웃 계산 알고리즘
const calculateMindMapLayout = (rootNode, collapsedIds) => {
  const nodes = [];
  const edges = [];

  const LEVEL_X_GAP = 270; // 깊이별 가로 간격
  const NODE_Y_GAP = 86;   // 리프 노드별 세로 간격

  // 서브트리의 세로 높이(가중치) 계산
  const getSubtreeHeight = (node) => {
    if (collapsedIds.has(node.id) || !node.children || node.children.length === 0) {
      return NODE_Y_GAP;
    }
    return node.children.reduce((sum, child) => sum + getSubtreeHeight(child), 0);
  };

  // 루트 노드 배치 (0, 0)
  nodes.push({
    ...rootNode,
    x: 0,
    y: 0,
    depth: 0,
    side: 'center',
    hasChildren: rootNode.children && rootNode.children.length > 0
  });

  if (collapsedIds.has(rootNode.id) || !rootNode.children || rootNode.children.length === 0) {
    return { nodes, edges };
  }

  // 1레벨(메인 카테고리)을 오른쪽과 왼쪽으로 균형 있게 분배
  const rightChildren = [];
  const leftChildren = [];
  let rightHeight = 0;
  let leftHeight = 0;

  rootNode.children.forEach((child, idx) => {
    const h = getSubtreeHeight(child);
    // 처음 두 카테고리는 오른쪽, 나머지는 왼쪽 혹은 높이가 낮은 쪽으로 배치
    if (idx < 2 || rightHeight <= leftHeight) {
      rightChildren.push(child);
      rightHeight += h;
    } else {
      leftChildren.push(child);
      leftHeight += h;
    }
  });

  // 재귀적으로 서브트리 좌표 할당
  const layoutBranch = (node, depth, startY, endY, side, parentX, parentY, inheritedColor) => {
    const midY = (startY + endY) / 2;
    const x = side === 'right' ? depth * LEVEL_X_GAP : -depth * LEVEL_X_GAP;
    const nodeColor = node.color || inheritedColor || 'blue';
    const hasChildren = node.children && node.children.length > 0;
    const isCollapsed = collapsedIds.has(node.id);

    nodes.push({
      ...node,
      color: nodeColor,
      x,
      y: midY,
      depth,
      side,
      hasChildren,
      isCollapsed
    });

    edges.push({
      id: `${parentX}-${parentY}->${x}-${midY}-${node.id}`,
      sourceX: parentX,
      sourceY: parentY,
      targetX: x,
      targetY: midY,
      color: nodeColor,
      side
    });

    if (hasChildren && !isCollapsed) {
      let currentY = startY;
      node.children.forEach((child) => {
        const childH = getSubtreeHeight(child);
        layoutBranch(
          child,
          depth + 1,
          currentY,
          currentY + childH,
          side,
          x,
          midY,
          nodeColor
        );
        currentY += childH;
      });
    }
  };

  // 오른쪽 가지 배치
  let currRightY = -rightHeight / 2;
  rightChildren.forEach((child) => {
    const h = getSubtreeHeight(child);
    layoutBranch(child, 1, currRightY, currRightY + h, 'right', 0, 0, child.color);
    currRightY += h;
  });

  // 왼쪽 가지 배치
  let currLeftY = -leftHeight / 2;
  leftChildren.forEach((child) => {
    const h = getSubtreeHeight(child);
    layoutBranch(child, 1, currLeftY, currLeftY + h, 'left', 0, 0, child.color);
    currLeftY += h;
  });

  return { nodes, edges };
};

export default function App() {
  // 상태 관리
  const [treeData, setTreeData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_MINDMAP_DATA;
    } catch {
      return INITIAL_MINDMAP_DATA;
    }
  });

  const [selectedId, setSelectedId] = useState('root');
  const [viewMode, setViewMode] = useState('mindmap'); // 'mindmap' | 'outline'
  const [collapsedIds, setCollapsedIds] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // 캔버스 줌 및 팬 상태
  const [zoom, setZoom] = useState(0.92);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // 인라인 빠른 편집 상태
  const [inlineEditingId, setInlineEditingId] = useState(null);
  const [inlineText, setInlineText] = useState('');

  // 로컬 스토리지 자동 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(treeData));
    } catch (e) {
      console.error('Failed to save mind map:', e);
    }
  }, [treeData]);

  // 토스트 알림 헬퍼
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // 현재 선택된 노드 객체
  const selectedNode = useMemo(
    () => findNodeById(treeData, selectedId) || treeData,
    [treeData, selectedId]
  );

  // 마인드맵 좌표 계산
  const { nodes: layoutNodes, edges: layoutEdges } = useMemo(
    () => calculateMindMapLayout(treeData, collapsedIds),
    [treeData, collapsedIds]
  );

  // 노드 접기/펼치기 토글
  const toggleCollapse = (id, e) => {
    if (e) e.stopPropagation();
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // 노드 속성 업데이트
  const handleUpdateNode = (id, updates) => {
    setTreeData((prev) =>
      updateNodeInTree(prev, id, (node) => ({
        ...node,
        ...updates
      }))
    );
  };

  // 하위 노드 추가
  const handleAddChild = (parentId, customTitle = '') => {
    const parent = findNodeById(treeData, parentId);
    if (!parent) return;

    // 루트에서 추가할 때는 새로운 카테고리 색상을 순환 할당
    const paletteKeys = ['blue', 'emerald', 'amber', 'rose', 'purple'];
    const assignedColor =
      parentId === 'root'
        ? paletteKeys[(parent.children?.length || 0) % paletteKeys.length]
        : parent.color || 'blue';

    const newId = `node-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newNode = {
      id: newId,
      text: customTitle || (parentId === 'root' ? '새 카테고리' : '새 세부 항목'),
      note: '',
      tag: '',
      important: false,
      color: assignedColor,
      children: []
    };

    setTreeData((prev) => addChildToNode(prev, parentId, newNode));
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      next.delete(parentId);
      return next;
    });
    setSelectedId(newId);
    setInlineEditingId(newId);
    setInlineText(newNode.text);
    showToast(parentId === 'root' ? '새 카테고리가 추가되었습니다.' : '하위 항목이 추가되었습니다.');
  };

  // 노드 삭제
  const handleDeleteNode = (targetId) => {
    if (targetId === 'root') {
      showToast('중심 주제는 삭제할 수 없습니다.');
      return;
    }
    setTreeData((prev) => deleteNodeFromTree(prev, targetId));
    if (selectedId === targetId) {
      setSelectedId('root');
    }
    showToast('항목이 삭제되었습니다.');
  };

  // 원본 데이터로 초기화
  const handleReset = () => {
    setTreeData(INITIAL_MINDMAP_DATA);
    setCollapsedIds(new Set());
    setSelectedId('root');
    setPan({ x: 0, y: 0 });
    setZoom(0.92);
    setShowResetConfirm(false);
    showToast('사진 속 원본 마인드맵으로 초기화되었습니다.');
  };

  // 마크다운 내보내기
  const handleExportMarkdown = () => {
    const buildMd = (node, depth = 0) => {
      const indent = '  '.repeat(depth);
      const prefix = depth === 0 ? '# ' : `${indent}- `;
      const star = node.important ? '⭐ ' : '';
      const tagStr = node.tag ? ` \`[${node.tag}]\`` : '';
      const noteStr = node.note ? `\n${indent}  > ${node.note}` : '';
      let result = `${prefix}${star}**${node.text}**${tagStr}${noteStr}\n`;
      if (node.children && node.children.length > 0) {
        node.children.forEach((c) => {
          result += buildMd(c, depth + 1);
        });
      }
      return result;
    };

    const mdContent = buildMd(treeData);
    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '동계방학_마인드맵.md';
    a.click();
    URL.revokeObjectURL(url);
    showToast('마크다운(.md) 파일로 저장되었습니다.');
  };

  // 캔버스 드래그(팬) 핸들러
  const handlePointerDown = (e) => {
    if (e.target.closest('[data-node-card="true"]')) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // 마우스 휠 줌 핸들러
  const handleWheel = (e) => {
    if (viewMode !== 'mindmap') return;
    if (e.ctrlKey || e.metaKey || true) {
      const delta = e.deltaY > 0 ? -0.07 : 0.07;
      setZoom((prev) => Math.min(1.8, Math.max(0.4, Number((prev + delta).toFixed(2)))));
    }
  };

  // 화면 중앙 정렬
  const resetViewCenter = () => {
    setPan({ x: 0, y: 0 });
    setZoom(0.92);
  };

  // 카테고리별 통계 계산
  const categoryStats = useMemo(() => {
    const countNodes = (n) => {
      if (!n.children || n.children.length === 0) return 1;
      return 1 + n.children.reduce((acc, c) => acc + countNodes(c), 0);
    };
    return (treeData.children || []).map((cat) => ({
      id: cat.id,
      text: cat.text,
      color: cat.color || 'blue',
      count: countNodes(cat)
    }));
  }, [treeData]);

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 text-slate-800 overflow-hidden select-none font-sans">
      {/* 상단 헤더 바 */}
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white border-b border-slate-200 shadow-xs z-20">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-600 text-white shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                동계 방학 마인드맵 플래너
              </h1>
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                4대 카테고리 그룹화
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              노드를 클릭해 내용을 수정하거나 새로운 계획 가지를 자유롭게 뻗어보세요.
            </p>
          </div>
        </div>

        {/* 중앙 뷰 전환 & 검색 */}
        <div className="flex items-center gap-2">
          <div className="relative hidden lg:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="키워드 검색 (예: 토익, 쿠팡, AWS)..."
              className="pl-9 pr-7 py-1.5 text-sm bg-slate-100 border border-transparent focus:bg-white focus:border-indigo-400 rounded-lg outline-none w-60 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/70">
            <button
              onClick={() => setViewMode('mindmap')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                viewMode === 'mindmap'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Network className="w-4 h-4" />
              <span>마인드맵</span>
            </button>
            <button
              onClick={() => setViewMode('outline')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                viewMode === 'outline'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ListTree className="w-4 h-4" />
              <span>목록 편집</span>
            </button>
          </div>
        </div>

        {/* 우측 액션 버튼 */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleAddChild('root')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors"
            title="중심 주제에 새 카테고리 추가"
          >
            <FolderPlus className="w-4 h-4" />
            <span className="hidden sm:inline">카테고리 추가</span>
          </button>

          <button
            onClick={handleExportMarkdown}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors"
            title="마크다운 파일로 다운로드"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">내보내기</span>
          </button>

          <button
            onClick={() => setShowResetConfirm(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 transition-colors"
            title="원본 마인드맵으로 초기화"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 카테고리 요약 범례 바 */}
      <div className="flex items-center gap-2 px-4 py-2 bg-slate-100/80 border-b border-slate-200/80 overflow-x-auto text-xs">
        <span className="font-semibold text-slate-500 shrink-0 mr-1">묶음 카테고리:</span>
        {categoryStats.map((cat) => {
          const theme = COLOR_THEMES[cat.color] || COLOR_THEMES.blue;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedId(cat.id);
                if (collapsedIds.has(cat.id)) toggleCollapse(cat.id);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all shrink-0 ${
                selectedId === cat.id
                  ? `${theme.bg} ${theme.text} ${theme.border} shadow-xs`
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  selectedId === cat.id ? 'bg-white' : theme.dot
                }`}
              />
              <span className="font-medium">{cat.text}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  selectedId === cat.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 메인 콘텐츠 영역 (캔버스/트리 + 우측 상세 편집 패널) */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* 좌측 메인 뷰 */}
        <div className="flex-1 relative overflow-hidden bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px]">
          {viewMode === 'mindmap' ? (
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              onWheel={handleWheel}
              className={`w-full h-full relative overflow-hidden ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* 중앙 기준 트랜스폼 레이어 */}
              <div
                style={{
                  transform: `translate(calc(50% + ${pan.x}px), calc(50% + ${pan.y}px)) scale(${zoom})`,
                  transformOrigin: '0 0'
                }}
                className="absolute top-0 left-0 w-0 h-0 transition-transform duration-75 ease-out"
              >
                {/* SVG 연결선 레이어 */}
                <svg className="overflow-visible pointer-events-none absolute top-0 left-0">
                  {layoutEdges.map((edge) => {
                    const theme = COLOR_THEMES[edge.color] || COLOR_THEMES.blue;
                    const midX = (edge.sourceX + edge.targetX) / 2;
                    // 부드러운 3차 베지어 곡선
                    const pathD = `M ${edge.sourceX} ${edge.sourceY} C ${midX} ${edge.sourceY}, ${midX} ${edge.targetY}, ${edge.targetX} ${edge.targetY}`;
                    return (
                      <path
                        key={edge.id}
                        d={pathD}
                        fill="none"
                        stroke={theme.stroke}
                        strokeWidth={edge.sourceX === 0 ? 3 : 2}
                        strokeOpacity={0.65}
                      />
                    );
                  })}
                </svg>

                {/* 노드 카드 레이어 */}
                {layoutNodes.map((node) => {
                  const isRoot = node.depth === 0;
                  const isCategory = node.depth === 1;
                  const isSelected = selectedId === node.id;
                  const theme = COLOR_THEMES[node.color] || COLOR_THEMES.blue;
                  const isSearchMatch =
                    searchQuery.trim() !== '' &&
                    (node.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      (node.note && node.note.toLowerCase().includes(searchQuery.toLowerCase())) ||
                      (node.tag && node.tag.toLowerCase().includes(searchQuery.toLowerCase())));

                  return (
                    <div
                      key={node.id}
                      data-node-card="true"
                      style={{
                        transform: `translate(${node.x}px, ${node.y}px) translate(-50%, -50%)`
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(node.id);
                      }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(node.id);
                        setInlineEditingId(node.id);
                        setInlineText(node.text);
                      }}
                      className={`group absolute flex flex-col justify-center transition-all duration-150 cursor-pointer ${
                        isRoot
                          ? 'px-6 py-4 rounded-2xl bg-slate-900 text-white border-2 border-slate-700 shadow-xl min-w-[160px] text-center z-20'
                          : isCategory
                          ? `px-4 py-3 rounded-xl ${theme.bg} ${theme.text} border-2 ${theme.border} shadow-md min-w-[165px] max-w-[220px] z-10`
                          : `px-3.5 py-2.5 rounded-xl ${theme.lightBg} ${theme.lightText} border ${theme.lightBorder} shadow-sm hover:shadow-md min-w-[150px] max-w-[230px] z-10`
                      } ${
                        isSelected
                          ? 'ring-4 ring-indigo-500/40 scale-[1.03]'
                          : 'hover:scale-[1.02]'
                      } ${isSearchMatch ? 'ring-4 ring-yellow-400 animate-pulse' : ''}`}
                    >
                      {/* 중요 별표 배지 */}
                      {node.important && (
                        <span
                          title="중요 항목"
                          className="absolute -top-2.5 -left-2 bg-amber-400 text-slate-900 p-1 rounded-full shadow-xs border border-white"
                        >
                          <Star className="w-3 h-3 fill-current" />
                        </span>
                      )}

                      {/* 빠른 하위 추가 버튼 (호버 시 노출) */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddChild(node.id);
                        }}
                        title="하위 항목 추가"
                        className="opacity-0 group-hover:opacity-100 absolute -top-2.5 -right-2 w-6 h-6 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-md transition-opacity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>

                      {/* 노드 텍스트 (더블클릭 시 인라인 수정) */}
                      {inlineEditingId === node.id ? (
                        <input
                          type="text"
                          autoFocus
                          value={inlineText}
                          onChange={(e) => setInlineText(e.target.value)}
                          onBlur={() => {
                            if (inlineText.trim()) {
                              handleUpdateNode(node.id, { text: inlineText.trim() });
                            }
                            setInlineEditingId(null);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              if (inlineText.trim()) {
                                handleUpdateNode(node.id, { text: inlineText.trim() });
                              }
                              setInlineEditingId(null);
                            } else if (e.key === 'Escape') {
                              setInlineEditingId(null);
                            }
                          }}
                          onClick={(e) => e.stopPropagation()}
                          className="w-full px-1.5 py-0.5 text-sm font-bold text-slate-900 bg-white rounded border border-indigo-400 outline-none"
                        />
                      ) : (
                        <div
                          className={`font-bold leading-snug break-keep ${
                            isRoot ? 'text-lg' : isCategory ? 'text-sm' : 'text-[13px]'
                          }`}
                        >
                          {node.text}
                        </div>
                      )}

                      {/* 일정/태그 배지 */}
                      {node.tag && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                              isRoot || isCategory
                                ? 'bg-white/20 text-white border-white/20'
                                : theme.badge
                            }`}
                          >
                            <Calendar className="w-2.5 h-2.5 shrink-0" />
                            <span className="truncate max-w-[170px]">{node.tag}</span>
                          </span>
                        </div>
                      )}

                      {/* 접기/펼치기 토글 버튼 */}
                      {node.hasChildren && !isRoot && (
                        <button
                          onClick={(e) => toggleCollapse(node.id, e)}
                          title={node.isCollapsed ? '하위 항목 펼치기' : '하위 항목 접기'}
                          className={`absolute top-1/2 -translate-y-1/2 ${
                            node.side === 'left' ? '-left-3' : '-right-3'
                          } w-5 h-5 rounded-full bg-white border border-slate-300 text-slate-600 hover:bg-slate-100 flex items-center justify-center text-[10px] font-bold shadow-xs`}
                        >
                          {node.isCollapsed ? `+${node.children.length}` : '−'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 좌측 하단 줌/화면 컨트롤 플로팅 바 */}
              <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs p-1.5 rounded-xl border border-slate-200 shadow-md z-20">
                <button
                  onClick={() => setZoom((z) => Math.max(0.4, Number((z - 0.1).toFixed(2))))}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
                  title="축소"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-slate-600 w-12 text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.1).toFixed(2))))}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
                  title="확대"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <div className="w-px h-5 bg-slate-200 mx-0.5" />
                <button
                  onClick={resetViewCenter}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-xs font-medium text-slate-700"
                  title="화면 중앙으로 이동"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>중앙 정렬</span>
                </button>
              </div>

              {/* 조작 팁 안내 */}
              <div className="hidden sm:flex items-center gap-2 absolute top-3 left-4 px-3 py-1.5 rounded-lg bg-white/85 backdrop-blur-xs border border-slate-200/80 text-[11px] text-slate-500 pointer-events-none">
                <span>💡 빈 화면 드래그: 이동</span>
                <span>•</span>
                <span>휠: 확대/축소</span>
                <span>•</span>
                <span>노드 더블클릭: 빠른 이름 수정</span>
              </div>
            </div>
          ) : (
            /* 트리 아웃라인 목록 편집 뷰 */
            <div className="w-full h-full overflow-y-auto p-4 sm:p-8 bg-slate-50">
              <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      계층형 목록으로 한눈에 보기 & 수정
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      카테고리별로 묶인 전체 계획을 빠르게 검토하고 하위 항목을 추가할 수 있습니다.
                    </p>
                  </div>
                  <button
                    onClick={() => handleAddChild('root')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>카테고리 추가</span>
                  </button>
                </div>

                <OutlineTreeItem
                  node={treeData}
                  depth={0}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  onAddChild={handleAddChild}
                  onDelete={handleDeleteNode}
                  collapsedIds={collapsedIds}
                  onToggleCollapse={toggleCollapse}
                  searchQuery={searchQuery}
                />
              </div>
            </div>
          )}
        </div>

        {/* 우측 노드 상세 편집 패널 */}
        <aside className="w-80 sm:w-96 bg-white border-l border-slate-200 flex flex-col h-full overflow-y-auto z-20 shadow-lg">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
            <div className="flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-indigo-600" />
              <h2 className="text-sm font-bold text-slate-800">선택 항목 상세 편집</h2>
            </div>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-200/70 text-slate-600">
              {selectedNode.id === 'root' ? '중심 주제' : '하위 노드'}
            </span>
          </div>

          <div className="p-5 flex-1 space-y-5">
            {/* 항목 제목 */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                항목 이름 (제목)
              </label>
              <input
                type="text"
                value={selectedNode.text}
                onChange={(e) => handleUpdateNode(selectedNode.id, { text: e.target.value })}
                className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                placeholder="계획 이름을 입력하세요"
              />
            </div>

            {/* 일정 / 핵심 태그 */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>일정 · 시간 · 목표 배지</span>
              </label>
              <input
                type="text"
                value={selectedNode.tag || ''}
                onChange={(e) => handleUpdateNode(selectedNode.id, { tag: e.target.value })}
                className="w-full px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all"
                placeholder="예: 1.26~2.06, 주5 10~15, 목표 900"
              />
            </div>

            {/* 상세 메모 */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-1.5">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                <span>세부 메모 및 실행 계획</span>
              </label>
              <textarea
                rows={3}
                value={selectedNode.note || ''}
                onChange={(e) => handleUpdateNode(selectedNode.id, { note: e.target.value })}
                className="w-full px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition-all resize-none"
                placeholder="구체적인 실천 방법이나 참고사항을 적어보세요..."
              />
            </div>

            {/* 중요도 토글 */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50/60 border border-amber-200/70">
              <div className="flex items-center gap-2">
                <Star
                  className={`w-4 h-4 ${
                    selectedNode.important ? 'text-amber-500 fill-amber-400' : 'text-slate-400'
                  }`}
                />
                <div>
                  <div className="text-xs font-bold text-slate-800">중요 계획 강조 표시</div>
                  <div className="text-[11px] text-slate-500">별표 배지로 우선순위를 표시합니다</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleUpdateNode(selectedNode.id, { important: !selectedNode.important })
                }
                className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                  selectedNode.important ? 'bg-amber-500' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    selectedNode.important ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* 카테고리 색상 테마 선택 */}
            {selectedNode.id !== 'root' && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2">
                  노드 색상 테마
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(COLOR_THEMES)
                    .filter(([key]) => key !== 'slate')
                    .map(([key, theme]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleUpdateNode(selectedNode.id, { color: key })}
                        className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium transition-all ${
                          selectedNode.color === key
                            ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${theme.dot}`} />
                        <span className="truncate">{theme.name.split(' ')[0]}</span>
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* 하위 항목 목록 미리보기 & 빠른 추가 */}
            <div className="pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600">
                  연결된 하위 항목 ({selectedNode.children?.length || 0})
                </span>
                <button
                  onClick={() => handleAddChild(selectedNode.id)}
                  className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>하위 항목 추가</span>
                </button>
              </div>

              {selectedNode.children && selectedNode.children.length > 0 ? (
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {selectedNode.children.map((child) => (
                    <div
                      key={child.id}
                      onClick={() => setSelectedId(child.id)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 hover:bg-indigo-50/70 border border-slate-200/70 cursor-pointer transition-colors"
                    >
                      <span className="text-xs font-medium text-slate-800 truncate">
                        {child.important && '⭐ '}
                        {child.text}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 bg-slate-50 rounded-lg p-3 text-center">
                  하위 항목이 없습니다. 위 버튼을 눌러 세부 계획을 추가해보세요.
                </p>
              )}
            </div>
          </div>

          {/* 하단 액션 버튼 영역 */}
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center gap-2">
            <button
              onClick={() => handleAddChild(selectedNode.id)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>하위 가지 추가</span>
            </button>

            {selectedNode.id !== 'root' && (
              <button
                onClick={() => handleDeleteNode(selectedNode.id)}
                className="flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold transition-colors"
                title="선택된 항목과 하위 항목 삭제"
              >
                <Trash2 className="w-4 h-4" />
                <span>삭제</span>
              </button>
            )}
          </div>
        </aside>
      </div>

      {/* 초기화 확인 모달 (confirm() 대체) */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              마인드맵을 원본으로 초기화할까요?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-5">
              직접 수정하거나 추가한 내용이 모두 사라지고, 처음 사진에서 정리된 4대 카테고리 구조로 되돌아갑니다.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                취소
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white"
              >
                초기화 실행
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 하단 플로팅 토스트 메시지 */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 sm:right-[25rem] bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium flex items-center gap-2 z-50 animate-bounce">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

// 아웃라인(트리 목록) 뷰용 재귀 컴포넌트
function OutlineTreeItem({
  node,
  depth,
  selectedId,
  onSelect,
  onAddChild,
  onDelete,
  collapsedIds,
  onToggleCollapse,
  searchQuery
}) {
  const hasChildren = node.children && node.children.length > 0;
  const isCollapsed = collapsedIds.has(node.id);
  const isSelected = selectedId === node.id;
  const theme = COLOR_THEMES[node.color] || COLOR_THEMES.blue;

  const isMatch =
    searchQuery.trim() !== '' &&
    (node.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (node.note && node.note.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (node.tag && node.tag.toLowerCase().includes(searchQuery.toLowerCase())));

  return (
    <div className={depth > 0 ? 'ml-5 sm:ml-7 border-l-2 border-slate-200/80 pl-3 my-1.5' : ''}>
      <div
        onClick={() => onSelect(node.id)}
        className={`group flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-all cursor-pointer ${
          isSelected
            ? 'bg-indigo-50/90 border-indigo-400 shadow-xs'
            : 'bg-white border-slate-200/80 hover:border-slate-300'
        } ${isMatch ? 'ring-2 ring-yellow-400 bg-yellow-50/50' : ''}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {hasChildren ? (
            <button
              onClick={(e) => onToggleCollapse(node.id, e)}
              className="p-1 rounded-md hover:bg-slate-200/70 text-slate-500"
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          ) : (
            <span className="w-6 flex justify-center">
              <span className={`w-2 h-2 rounded-full ${theme.dot}`} />
            </span>
          )}

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              {node.important && <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />}
              <span
                className={`font-bold truncate ${
                  depth === 0 ? 'text-base text-slate-900' : 'text-sm text-slate-800'
                }`}
              >
                {node.text}
              </span>
              {node.tag && (
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${theme.badge}`}>
                  {node.tag}
                </span>
              )}
            </div>
            {node.note && <p className="text-xs text-slate-500 truncate mt-0.5">{node.note}</p>}
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddChild(node.id);
            }}
            className="p-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-600"
            title="하위 항목 추가"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          {node.id !== 'root' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(node.id);
              }}
              className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600"
              title="삭제"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {hasChildren && !isCollapsed && (
        <div className="mt-1">
          {node.children.map((child) => (
            <OutlineTreeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
              onAddChild={onAddChild}
              onDelete={onDelete}
              collapsedIds={collapsedIds}
              onToggleCollapse={onToggleCollapse}
              searchQuery={searchQuery}
            />
          ))}
        </div>
      )}
    </div>
  );
}