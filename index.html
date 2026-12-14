<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>동계 방학 마인드맵</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
    body { font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
  </style>
</head>
<body class="bg-slate-50 text-slate-900">
  <div id="root"></div>

  <script type="text/babel">
    const { useState, useEffect, useRef } = React;

    const STORAGE_KEY = 'winter_break_mindmap_v1';

    const INITIAL_DATA = {
      id: 'root',
      title: '동계 방학',
      color: 'slate',
      note: '방학 목표 및 전체 계획 마인드맵',
      children: [
        {
          id: 'cat-dev',
          title: '개발 & IT 역량',
          color: 'blue',
          note: '전공 심화, 자격증 취득, 포트폴리오 및 기록',
          children: [
            {
              id: 'dev-cert',
              title: '자격증',
              color: 'blue',
              children: [
                {
                  id: 'dev-aws',
                  title: 'AWS',
                  color: 'blue',
                  children: [
                    { id: 'dev-aws-proj', title: '할 수 있는 플젝', color: 'blue', note: '배운 클라우드 서비스 활용한 미니 프로젝트 진행' }
                  ]
                },
                {
                  id: 'dev-linux',
                  title: '리눅스마스터 1급',
                  badge: '1.26~2.06 / 시험 3.14(토)',
                  color: 'blue',
                  important: true,
                  children: [
                    { id: 'dev-linux-lib', title: '경기도서관·한밭도서관 학습', badge: '100p.', color: 'blue' }
                  ]
                }
              ]
            },
            { id: 'dev-academy', title: '컴퓨터 학원', color: 'blue' },
            { id: 'dev-blog', title: '기술블로그 작성', color: 'blue', note: '학습 내용 및 트러블슈팅 정리' }
          ]
        },
        {
          id: 'cat-lang',
          title: '어학 & 자기계발',
          color: 'emerald',
          note: '영어 점수 달성 및 독서 습관',
          children: [
            {
              id: 'lang-eng',
              title: '영어',
              color: 'emerald',
              children: [
                {
                  id: 'eng-toeic',
                  title: '토익',
                  badge: '목표 900',
                  color: 'emerald',
                  important: true,
                  children: [
                    { id: 'toeic-review', title: '복습', color: 'emerald' },
                    { id: 'toeic-academy', title: '학원', color: 'emerald' },
                    { id: 'toeic-lecture', title: '인강', color: 'emerald' }
                  ]
                },
                {
                  id: 'eng-speaking',
                  title: '토플, 토스',
                  color: 'emerald',
                  children: [
                    {
                      id: 'eng-ai',
                      title: '제미나이 AI 예약으로 챗지피티 90일 영어공부',
                      badge: '90일 루틴',
                      color: 'emerald'
                    }
                  ]
                }
              ]
            },
            { id: 'lang-book', title: '책읽기', color: 'emerald' }
          ]
        },
        {
          id: 'cat-work',
          title: '경제 활동 & 알바',
          color: 'amber',
          note: '단기·주말 아르바이트 근무 계획',
          children: [
            {
              id: 'work-parttime',
              title: '알바',
              color: 'amber',
              children: [
                {
                  id: 'work-weekend',
                  title: '주말일',
                  color: 'amber',
                  children: [
                    { id: 'work-buffet', title: '뷔페', badge: '주5 / 10~15시', color: 'amber' },
                    { id: 'work-fresh', title: '프레시즈(쿠팡)', badge: '주2(목,금) / 14~20시', color: 'amber', important: true }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'cat-leisure',
          title: '여가 & 휴식',
          color: 'rose',
          note: '리프레시 및 취미·여행',
          children: [
            {
              id: 'leisure-play',
              title: '놀기 / 볼거리',
              color: 'rose',
              children: [
                { id: 'leisure-ski', title: '스키', color: 'rose' },
                { id: 'leisure-japan', title: '일본', color: 'rose' },
                { id: 'leisure-gf', title: '여친', color: 'rose' }
              ]
            }
          ]
        }
      ]
    };

    const COLOR_STYLES = {
      slate: { bg: 'bg-slate-800 text-white border-slate-900', soft: 'bg-slate-100 text-slate-800 border-slate-300', badge: 'bg-slate-200 text-slate-800', dot: 'bg-slate-700' },
      blue: { bg: 'bg-blue-600 text-white border-blue-700', soft: 'bg-blue-50 text-blue-900 border-blue-200', badge: 'bg-blue-100 text-blue-800', dot: 'bg-blue-500' },
      emerald: { bg: 'bg-emerald-600 text-white border-emerald-700', soft: 'bg-emerald-50 text-emerald-900 border-emerald-200', badge: 'bg-emerald-100 text-emerald-800', dot: 'bg-emerald-500' },
      amber: { bg: 'bg-amber-500 text-white border-amber-600', soft: 'bg-amber-50 text-amber-900 border-amber-200', badge: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500' },
      rose: { bg: 'bg-rose-500 text-white border-rose-600', soft: 'bg-rose-50 text-rose-900 border-rose-200', badge: 'bg-rose-100 text-rose-800', dot: 'bg-rose-500' },
      purple: { bg: 'bg-purple-600 text-white border-purple-700', soft: 'bg-purple-50 text-purple-900 border-purple-200', badge: 'bg-purple-100 text-purple-800', dot: 'bg-purple-500' }
    };

    function findNode(node, id) {
      if (node.id === id) return node;
      if (!node.children) return null;
      for (const child of node.children) {
        const found = findNode(child, id);
        if (found) return found;
      }
      return null;
    }

    function updateNode(node, id, updater) {
      if (node.id === id) return updater(node);
      if (!node.children) return node;
      return { ...node, children: node.children.map((c) => updateNode(c, id, updater)) };
    }

    function deleteNode(node, id) {
      if (!node.children) return node;
      return {
        ...node,
        children: node.children
          .filter((c) => c.id !== id)
          .map((c) => deleteNode(c, id))
      };
    }

    function toMarkdown(node, depth = 0) {
      const indent = '  '.repeat(depth);
      const star = node.important ? '⭐ ' : '';
      const badge = node.badge ? ` \`[${node.badge}]\`` : '';
      const note = node.note ? ` — *${node.note}*` : '';
      const line = depth === 0
        ? `# ${star}${node.title}${badge}${note}\n`
        : `${indent}- ${star}**${node.title}**${badge}${note}\n`;
      const childrenMd = (node.children || []).map((c) => toMarkdown(c, depth + 1)).join('');
      return line + childrenMd;
    }

    function TreeBranch({ node, depth = 0, selectedId, onSelect, onAddChild, onQuickRename }) {
      const [collapsed, setCollapsed] = useState(false);
      const [editing, setEditing] = useState(false);
      const [tempTitle, setTempTitle] = useState(node.title);

      useEffect(() => { setTempTitle(node.title); }, [node.title]);

      const colorKey = node.color || 'blue';
      const style = COLOR_STYLES[colorKey] || COLOR_STYLES.blue;
      const isSelected = selectedId === node.id;
      const isRoot = depth === 0;
      const isCategory = depth === 1;
      const hasChildren = node.children && node.children.length > 0;

      const commitRename = () => {
        setEditing(false);
        const trimmed = tempTitle.trim();
        if (trimmed && trimmed !== node.title) {
          onQuickRename(node.id, trimmed);
        } else {
          setTempTitle(node.title);
        }
      };

      return (
        <div className="flex items-center">
          <div className="flex items-center group relative">
            <div
              onClick={() => onSelect(node.id)}
              onDoubleClick={() => { setEditing(true); setTempTitle(node.title); }}
              className={`cursor-pointer rounded-xl border px-3.5 py-2 shadow-sm transition-all select-none flex items-center gap-2 ${
                isRoot
                  ? 'bg-slate-900 text-white border-slate-950 text-base font-bold px-5 py-3 shadow-md'
                  : isCategory
                  ? `${style.bg} font-semibold text-sm`
                  : `${style.soft} text-sm font-medium bg-white`
              } ${isSelected ? 'ring-2 ring-offset-2 ring-indigo-500 scale-[1.02]' : 'hover:shadow-md'}`}
            >
              {node.important && <span title="중요 항목">⭐</span>}
              {editing ? (
                <input
                  autoFocus
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  onBlur={commitRename}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') commitRename();
                    if (e.key === 'Escape') { setEditing(false); setTempTitle(node.title); }
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white text-slate-900 px-1.5 py-0.5 rounded border border-indigo-400 outline-none text-sm min-w-[90px]"
                />
              ) : (
                <span className="whitespace-nowrap">{node.title}</span>
              )}
              {node.badge && (
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${
                  isRoot || isCategory ? 'bg-white/20 text-white' : style.badge
                }`}>
                  {node.badge}
                </span>
              )}
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); onAddChild(node.id); }}
              title="하위 항목 추가"
              className="ml-1.5 opacity-0 group-hover:opacity-100 focus:opacity-100 w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shadow hover:bg-indigo-700 transition"
            >
              +
            </button>

            {hasChildren && (
              <button
                onClick={(e) => { e.stopPropagation(); setCollapsed(!collapsed); }}
                title={collapsed ? '펼치기' : '접기'}
                className="ml-1 w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center justify-center hover:bg-slate-300"
              >
                {collapsed ? `+${node.children.length}` : '−'}
              </button>
            )}
          </div>

          {hasChildren && !collapsed && (
            <div className="flex items-center">
              <div className="w-6 h-[2px] bg-slate-300"></div>
              <div className="flex flex-col gap-3 border-l-2 border-slate-300 pl-4 py-1">
                {node.children.map((child) => (
                  <div key={child.id} className="relative flex items-center">
                    <div className="w-4 h-[2px] bg-slate-300 -ml-4 mr-0"></div>
                    <TreeBranch
                      node={child}
                      depth={depth + 1}
                      selectedId={selectedId}
                      onSelect={onSelect}
                      onAddChild={onAddChild}
                      onQuickRename={onQuickRename}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    function ListBranch({ node, depth = 0, selectedId, onSelect, onAddChild }) {
      const style = COLOR_STYLES[node.color || 'blue'] || COLOR_STYLES.blue;
      const isSelected = selectedId === node.id;

      return (
        <div className={depth > 0 ? 'ml-6 border-l border-slate-200 pl-3 mt-1.5' : 'mt-2'}>
          <div
            onClick={() => onSelect(node.id)}
            className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer transition ${
              isSelected ? 'border-indigo-500 bg-indigo-50/60' : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`}></span>
              {node.important && <span>⭐</span>}
              <span className={depth === 0 ? 'font-bold text-base' : depth === 1 ? 'font-semibold text-sm' : 'text-sm'}>
                {node.title}
              </span>
              {node.badge && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${style.badge}`}>{node.badge}</span>
              )}
              {node.note && <span className="text-xs text-slate-500">({node.note})</span>}
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onAddChild(node.id); }}
              className="text-xs px-2 py-1 rounded bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-700 font-medium"
            >
              + 하위 추가
            </button>
          </div>
          {(node.children || []).map((child) => (
            <ListBranch
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
              onAddChild={onAddChild}
            />
          ))}
        </div>
      );
    }

    function App() {
      const [tree, setTree] = useState(() => {
        try {
          const saved = localStorage.getItem(STORAGE_KEY);
          return saved ? JSON.parse(saved) : INITIAL_DATA;
        } catch {
          return INITIAL_DATA;
        }
      });
      const [selectedId, setSelectedId] = useState('cat-dev');
      const [viewMode, setViewMode] = useState('map');
      const [toast, setToast] = useState('');
      const fileInputRef = useRef(null);

      useEffect(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(tree));
        } catch (e) {
          console.error(e);
        }
      }, [tree]);

      const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(''), 2400);
      };

      const selectedNode = findNode(tree, selectedId) || tree;

      const handleUpdateSelected = (patch) => {
        setTree((prev) => updateNode(prev, selectedNode.id, (n) => ({ ...n, ...patch })));
      };

      const handleAddChild = (parentId) => {
        const parent = findNode(tree, parentId);
        const newId = 'node-' + Date.now();
        const newNode = {
          id: newId,
          title: '새 항목',
          color: parent?.color || 'blue',
          children: []
        };
        setTree((prev) =>
          updateNode(prev, parentId, (n) => ({
            ...n,
            children: [...(n.children || []), newNode]
          }))
        );
        setSelectedId(newId);
      };

      const handleDeleteSelected = () => {
        if (selectedNode.id === 'root') return;
        setTree((prev) => deleteNode(prev, selectedNode.id));
        setSelectedId('root');
        showToast('항목이 삭제되었습니다.');
      };

      const handleReset = () => {
        if (confirm('초기 마인드맵 데이터로 되돌리시겠습니까?')) {
          setTree(INITIAL_DATA);
          setSelectedId('root');
          showToast('초기 상태로 복원되었습니다.');
        }
      };

      const downloadFile = (content, filename, type) => {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
      };

      const handleExportMd = () => {
        downloadFile(toMarkdown(tree), '동계방학_마인드맵.md', 'text/markdown;charset=utf-8');
        showToast('마크다운(.md) 파일로 저장했습니다.');
      };

      const handleBackupJson = () => {
        downloadFile(JSON.stringify(tree, null, 2), 'winter_mindmap_backup.json', 'application/json');
        showToast('JSON 백업 파일이 다운로드되었습니다.');
      };

      const handleRestoreJson = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const parsed = JSON.parse(ev.target.result);
            if (parsed && parsed.id && parsed.title) {
              setTree(parsed);
              setSelectedId(parsed.id);
              showToast('백업 파일을 불러왔습니다.');
            } else {
              alert('올바른 마인드맵 백업 파일이 아닙니다.');
            }
          } catch {
            alert('파일을 읽는 중 오류가 발생했습니다.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      };

      return (
        <div className="min-h-screen flex flex-col">
          {/* 상단 툴바 */}
          <header className="bg-white border-b border-slate-200 px-5 py-3 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20">
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-bold text-slate-900">🗺️ 동계 방학 마인드맵</h1>
              <span className="text-xs text-slate-500 hidden sm:inline">클릭하여 수정 · 더블클릭으로 빠른 이름 변경 · 자동 저장됨</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="bg-slate-100 p-1 rounded-lg flex text-xs font-semibold">
                <button
                  onClick={() => setViewMode('map')}
                  className={`px-3 py-1 rounded-md transition ${viewMode === 'map' ? 'bg-white shadow text-indigo-600' : 'text-slate-600'}`}
                >
                  마인드맵 뷰
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-1 rounded-md transition ${viewMode === 'list' ? 'bg-white shadow text-indigo-600' : 'text-slate-600'}`}
                >
                  목록 편집 뷰
                </button>
              </div>

              <button onClick={handleExportMd} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                MD 내보내기
              </button>
              <button onClick={handleBackupJson} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200">
                백업(JSON)
              </button>
              <button onClick={() => fileInputRef.current?.click()} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200">
                불러오기
              </button>
              <input ref={fileInputRef} type="file" accept=".json" onChange={handleRestoreJson} className="hidden" />
              <button onClick={handleReset} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100">
                초기화
              </button>
            </div>
          </header>

          {toast && (
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg z-50">
              {toast}
            </div>
          )}

          {/* 메인 영역 */}
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            {/* 캔버스 / 리스트 */}
            <main className="flex-1 overflow-auto p-6">
              {viewMode === 'map' ? (
                <div className="min-w-max py-4">
                  <TreeBranch
                    node={tree}
                    selectedId={selectedNode.id}
                    onSelect={setSelectedId}
                    onAddChild={handleAddChild}
                    onQuickRename={(id, title) =>
                      setTree((prev) => updateNode(prev, id, (n) => ({ ...n, title })))
                    }
                  />
                </div>
              ) : (
                <div className="max-w-3xl mx-auto">
                  <ListBranch
                    node={tree}
                    selectedId={selectedNode.id}
                    onSelect={setSelectedId}
                    onAddChild={handleAddChild}
                  />
                </div>
              )}
            </main>

            {/* 우측 상세 편집 패널 */}
            <aside className="w-full lg:w-80 bg-white border-t lg:border-t-0 lg:border-l border-slate-200 p-5 flex flex-col gap-4 shrink-0">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-800">선택된 항목 편집</h2>
                <button
                  onClick={() => handleAddChild(selectedNode.id)}
                  className="text-xs px-2.5 py-1 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                >
                  + 하위 항목 추가
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">항목 이름</label>
                <input
                  type="text"
                  value={selectedNode.title}
                  onChange={(e) => handleUpdateSelected({ title: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">일정 / 목표 배지</label>
                <input
                  type="text"
                  placeholder="예: 1.26~2.06, 목표 900"
                  value={selectedNode.badge || ''}
                  onChange={(e) => handleUpdateSelected({ badge: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">세부 메모</label>
                <textarea
                  rows="3"
                  placeholder="세부 실행 계획이나 메모를 입력하세요"
                  value={selectedNode.note || ''}
                  onChange={(e) => handleUpdateSelected({ note: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-600">중요 표시 (⭐)</label>
                <input
                  type="checkbox"
                  checked={!!selectedNode.important}
                  onChange={(e) => handleUpdateSelected({ important: e.target.checked })}
                  className="w-4 h-4 accent-indigo-600 cursor-pointer"
                />
              </div>

              {selectedNode.id !== 'root' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">카테고리 색상</label>
                  <div className="flex gap-2">
                    {Object.entries(COLOR_STYLES).map(([key, val]) => (
                      <button
                        key={key}
                        onClick={() => handleUpdateSelected({ color: key })}
                        className={`w-6 h-6 rounded-full ${val.dot} ${
                          selectedNode.color === key ? 'ring-2 ring-offset-2 ring-slate-800' : 'opacity-75 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {selectedNode.id !== 'root' && (
                <button
                  onClick={handleDeleteSelected}
                  className="mt-2 w-full py-2 rounded-lg border border-rose-200 bg-rose-50 text-rose-600 text-xs font-semibold hover:bg-rose-100"
                >
                  이 항목 삭제 (하위 포함)
                </button>
              )}
            </aside>
          </div>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<App />);
  </script>
</body>
</html>
