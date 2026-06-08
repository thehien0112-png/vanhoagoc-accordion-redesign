const { useState, useMemo } = React;

// ============ Data ============
const APPS = [
  { id:1, name:'MIK EDUCATION' },
  { id:2, name:'Triết Lý Gốc' },
  { id:3, name:'Văn Hoá Dân Tộc' },
  { id:4, name:'Đạo Đức Trí Tuệ' },
  { id:5, name:'Giáo Dục Địa Phương NB' },
  { id:6, name:'3 GỐC và 3 ĐỘC-OLD' },
  { id:7, name:'Ocop Kiên Giang' },
  { id:8, name:'Ocop_demo' },
];

const CLASSES_BY_APP = {
  6: ['Lớp 1A','Lớp 1B','Lớp 2A','Lớp 2B','Lớp 3','Lớp 4','Lớp 5'],
  2: ['Lớp 1A','Lớp 1B','Lớp 2A'],
  3: ['Lớp 1A','Lớp 2A','Lớp 3A'],
  default: ['Lớp 1A','Lớp 1B','Lớp 2A','Lớp 2B'],
};

// Sample bài tập tree per app (mirrors what site shows for "3 GỐC và 3 ĐỘC-OLD")
const BAI_TAP_BY_APP = {
  6: [
    { name:'Trí Tuệ Cảm Xúc', items:['Nhận diện cảm xúc','Kiểm soát cảm xúc','Đồng cảm'] },
    { name:'Cống Hiến', items:['Cống hiến cho gia đình','Cống hiến cho cộng đồng'] },
    { name:'Hiếu Thảo', items:['Hiếu thảo với ông bà','Hiếu thảo với cha mẹ'] },
    { name:'Khiêm Nhường', items:['Lắng nghe người khác','Không khoe khoang'] },
    { name:'Mạnh Mẽ', items:['Vượt khó','Kiên trì','Bình tĩnh'] },
    { name:'Nhân Ái', items:['Yêu thương','Giúp đỡ người khó khăn'] },
    { name:'Tha Thứ', items:['Tha thứ cho bạn','Tha thứ cho bản thân'] },
    { name:'Trung Thực', items:['Nói lời thật','Hành động trung thực'] },
    { name:'Trí Tuệ', items:['Suy nghĩ sáng tạo','Học hỏi không ngừng'] },
    { name:'Bạn tốt', items:['Người bạn lắng nghe','Bạn đồng hành'] },
    { name:'Chấp nhận', items:['Chấp nhận sự khác biệt','Chấp nhận thất bại'] },
    { name:'Thiết kế cuộc đời viên mãn', items:['Mục tiêu cuộc sống','Giá trị bản thân'] },
  ],
  default: [
    { name:'Bài tập 1', items:['Câu hỏi 1','Câu hỏi 2'] },
    { name:'Bài tập 2', items:['Câu hỏi A','Câu hỏi B'] },
  ],
};

// ============ Top nav ============
function TopNav(){
  return (
    <div className="topnav">
      <div className="brand">Tool editor</div>
      <nav className="nav-links">
        <a href="#">Quản lý <Icon name="chevDown" size={14}/></a>
        <a href="#">Mã kích hoạt</a>
        <a href="#" style={{color:'var(--blue)'}}>Sự kiện</a>
        <a href="#">Cài đặt tài khoản</a>
        <a href="#">PCNL/NDCD <Icon name="chevDown" size={14}/></a>
      </nav>
      <div className="nav-spacer"></div>
      <div className="nav-user">
        <span className="avatar"><Icon name="reader" size={16}/></span>
        Vườn Tri Thức Việt <Icon name="chevDown" size={14}/>
      </div>
    </div>
  );
}

// ============ Accordion item ============
const STEP_DEFS = [
  { title:'Đơn vị & Lớp', desc:'Chọn App và lớp tổ chức sự kiện' },
  { title:'Thông tin sự kiện', desc:'Tên, ảnh đại diện hiển thị cho học sinh' },
  { title:'Thời gian & cấu hình chơi', desc:'Khoảng thời gian diễn ra và lượt chơi' },
  { title:'Chọn bài tập', desc:'Chọn các bài tập học sinh sẽ làm trong sự kiện' },
  { title:'Xác nhận & lưu', desc:'Kiểm tra và lưu sự kiện' },
];

function AccItem({index, open, done, locked, summary, onHeader, children}){
  const def = STEP_DEFS[index];
  return (
    <div className={'acc-item'+(open?' open':'')+(done?' done':'')+(locked?' locked':'')}>
      <button className="acc-head" onClick={()=>!locked && onHeader(index)} disabled={locked}>
        <span className="acc-dot">{done && !open ? <Icon name="check" size={16} stroke={3}/> : index+1}</span>
        <div className="acc-head-main">
          <div className="acc-title">{def.title}</div>
          {open ? <div className="acc-summary alt">{def.desc}</div>
            : <div className="acc-summary">{summary}</div>}
        </div>
        {done && !open && <span className="acc-edit"><Icon name="edit" size={14}/>Sửa</span>}
        {locked && <span className="acc-lock"><Icon name="lock" size={14}/></span>}
        {!locked && <span className="acc-caret"><Icon name="chevDown" size={18}/></span>}
      </button>
      {open && <div className="acc-body">{children}</div>}
    </div>
  );
}

// ============ Step 1 — App & Lớp ============
function Step1({appId, setAppId, lop, setLop}){
  const classes = CLASSES_BY_APP[appId] || CLASSES_BY_APP.default;
  return (
    <div>
      <p className="sec-sub">Chọn đơn vị/App tổ chức trước. Danh sách lớp và danh sách bài tập sẽ được nạp theo App đã chọn.</p>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Đơn vị / App <span style={{color:'#dc2626'}}>*</span></label>
          <select className="ctrl" value={appId||''} onChange={e=>{ setAppId(parseInt(e.target.value)||null); setLop(''); }}>
            <option value="">— Chọn App —</option>
            {APPS.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </div>
        <div>
          <label className="lbl-sm">Lớp / Phòng ban</label>
          <select className="ctrl" value={lop} disabled={!appId} onChange={e=>setLop(e.target.value)}>
            <option value="">— Chọn lớp (tuỳ chọn) —</option>
            {classes.map(c=><option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      {appId && (
        <div className="hint-line" style={{color:'#15803d',background:'#eefaf1',borderColor:'#cdeed6'}}>
          <Icon name="check" size={16} stroke={3}/>
          Đã chọn App <b style={{margin:'0 3px'}}>{APPS.find(a=>a.id===appId).name}</b>.
          Có <b style={{margin:'0 3px'}}>{classes.length}</b> lớp khả dụng và <b style={{margin:'0 3px'}}>{(BAI_TAP_BY_APP[appId]||BAI_TAP_BY_APP.default).length}</b> nhóm bài tập sẵn sàng.
        </div>
      )}
    </div>
  );
}

// ============ Step 2 — Thông tin sự kiện ============
function Step2({name, setName, img, setImg}){
  return (
    <div>
      <p className="sec-sub">Đặt tên sự kiện ngắn gọn và tải lên ảnh đại diện để hiển thị cho học sinh.</p>
      <div className="upload-grid">
        <div className={'dropzone'+(img?' filled':'')} onClick={()=>!img && setImg('banner-su-kien.png')}>
          <div className="dz-icon"><Icon name={img?'check':'upload2'} size={24} stroke={img?3:2}/></div>
          <div className="dz-title">Ảnh đại diện</div>
          {!img && <div className="dz-hint">JPG, PNG · 16:9 khuyến nghị</div>}
          {!img && <div className="dz-tag">Tuỳ chọn</div>}
          {img && (
            <div className="file-pill" onClick={e=>e.stopPropagation()}>
              <Icon name="fileSpread" size={16}/>{img}
              <span className="x" onClick={()=>setImg(null)}><Icon name="x" size={14}/></span>
            </div>
          )}
        </div>
        <div>
          <label className="lbl-sm">Tên sự kiện <span style={{color:'#dc2626'}}>*</span></label>
          <input className="ctrl" placeholder="VD: Thử thách 3 gốc tuần 1" value={name} onChange={e=>setName(e.target.value)}/>
          <p className="sec-sub" style={{marginTop:10}}>Tên sẽ hiển thị trên trang sự kiện học sinh tham gia. Tối đa 80 ký tự.</p>
        </div>
      </div>
    </div>
  );
}

// ============ Step 3 — Thời gian & cấu hình ============
function Step3({cfg, setCfg}){
  const upd = patch => setCfg(c=>({...c, ...patch}));
  return (
    <div>
      <p className="sec-sub">Khoảng thời gian sự kiện mở, số lượt mỗi học sinh có thể tham gia và thời lượng mỗi lượt.</p>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Thời gian bắt đầu <span style={{color:'#dc2626'}}>*</span></label>
          <input type="datetime-local" className="ctrl" value={cfg.start} onChange={e=>upd({start:e.target.value})}/>
        </div>
        <div>
          <label className="lbl-sm">Thời gian kết thúc <span style={{color:'#dc2626'}}>*</span></label>
          <input type="datetime-local" className="ctrl" value={cfg.end} onChange={e=>upd({end:e.target.value})}/>
        </div>
      </div>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Lượt chơi tối đa / học sinh <span style={{color:'#dc2626'}}>*</span></label>
          <input type="number" className="ctrl" min="1" placeholder="VD: 1" value={cfg.luot} onChange={e=>upd({luot:e.target.value})}/>
        </div>
        <div>
          <label className="lbl-sm">Thời lượng mỗi lượt (giây) <span style={{color:'#dc2626'}}>*</span></label>
          <input type="number" className="ctrl" min="10" placeholder="VD: 300" value={cfg.thoiluong} onChange={e=>upd({thoiluong:e.target.value})}/>
        </div>
      </div>
      {cfg.start && cfg.end && new Date(cfg.end) <= new Date(cfg.start) && (
        <div className="hint-line"><Icon name="warn" size={16}/>Thời gian kết thúc phải sau thời gian bắt đầu.</div>
      )}
    </div>
  );
}

// ============ Step 4 — Chọn bài tập (tree) ============
function Step4({appId, picked, setPicked}){
  const [openGroups, setOpenGroups] = useState(new Set([0]));
  const [q, setQ] = useState('');
  const groups = BAI_TAP_BY_APP[appId] || BAI_TAP_BY_APP.default;

  const filtered = groups.map((g,gi)=>({
    g, gi,
    items: g.items.map((it,ii)=>({it,ii,key:gi+'-'+ii}))
      .filter(({it})=> !q || it.toLowerCase().includes(q.toLowerCase()) || g.name.toLowerCase().includes(q.toLowerCase()))
  })).filter(x=>x.items.length>0);

  const allKeys = groups.flatMap((g,gi)=>g.items.map((_,ii)=>gi+'-'+ii));
  const allOn = picked.size===allKeys.length && allKeys.length>0;
  const someOn = picked.size>0 && !allOn;

  const toggle = key => setPicked(s=>{const n=new Set(s); n.has(key)?n.delete(key):n.add(key); return n;});
  const toggleGroup = (gi, keys)=> setPicked(s=>{
    const n=new Set(s); const allOnG = keys.every(k=>n.has(k));
    keys.forEach(k=> allOnG?n.delete(k):n.add(k)); return n;
  });
  const toggleAll = ()=> setPicked(allOn? new Set() : new Set(allKeys));

  return (
    <div>
      <p className="sec-sub">Chọn các bài tập học sinh sẽ làm trong sự kiện. Có thể chọn nhiều bài thuộc các nhóm khác nhau.</p>

      <div className="s2-bar">
        <button className="btn btn-ghost" style={{border:'1.5px solid var(--line-2)',height:42}} onClick={toggleAll}>
          <Check on={allOn} indet={someOn}/>{allOn?'Bỏ chọn tất cả':'Chọn tất cả'}
        </button>
        <input className="s2-search" placeholder="Tìm theo tên bài, nhóm bài…" value={q} onChange={e=>setQ(e.target.value)}/>
        <div className="sel-summary">Đã chọn <span className="count-chip">{picked.size}/{allKeys.length}</span> bài</div>
      </div>

      <div className="lessons">
        {filtered.map(({g,gi,items})=>{
          const keys = items.map(x=>x.key);
          const onCnt = keys.filter(k=>picked.has(k)).length;
          const open = openGroups.has(gi);
          return (
            <div className="wk" key={gi}>
              <div className={'wk-head'+(open?' open':'')} onClick={()=>setOpenGroups(s=>{const n=new Set(s);n.has(gi)?n.delete(gi):n.add(gi);return n;})}>
                <span className="caret"><Icon name="chevRight" size={16}/></span>
                <span onClick={e=>{e.stopPropagation();toggleGroup(gi,keys);}}>
                  <Check on={onCnt===keys.length} indet={onCnt>0&&onCnt<keys.length}/>
                </span>
                <div>
                  <div className="wk-name">{g.name}</div>
                  <div className="wk-theme">Nhóm bài tập</div>
                </div>
                <div className="wk-meta">
                  <span className="wk-badge">{onCnt}/{keys.length} bài</span>
                </div>
              </div>
              {open && items.map(({it,key})=>(
                <div className={'lesson-row'+(picked.has(key)?' sel':'')} key={key} onClick={()=>toggle(key)}>
                  <Check on={picked.has(key)}/>
                  <div className="l-main">
                    <div className="l-name">{it}</div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
        {filtered.length===0 && <div className="empty-note">Không tìm thấy bài tập nào khớp.</div>}
      </div>

      {picked.size===0 && <div className="hint-line"><Icon name="warn" size={16}/>Hãy chọn ít nhất một bài tập để tiếp tục.</div>}
    </div>
  );
}

// ============ Step 5 — Xác nhận & lưu ============
function Step5({appId, lop, name, img, cfg, picked, allKeys, phase, savedId}){
  const app = APPS.find(a=>a.id===appId);
  if(phase==='saved') return (
    <div className="done-hero">
      <div className="ring"><Icon name="check" size={40} stroke={3}/></div>
      <h3>Đã lưu sự kiện #{savedId}!</h3>
      <p>Sự kiện đã được thêm vào danh sách. Học sinh có thể tham gia khi đến thời gian bắt đầu.</p>
    </div>
  );
  if(phase==='saving') return (
    <div className="gen-wrap" style={{padding:30,textAlign:'center'}}>
      <div className="spin" style={{width:32,height:32,margin:'0 auto 14px'}}/>
      <div style={{fontWeight:700}}>Đang lưu sự kiện…</div>
    </div>
  );

  const fmtDt = s => s ? new Date(s).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}) : '—';

  return (
    <div>
      <p className="sec-sub">Kiểm tra lại thông tin trước khi lưu.</p>
      <div className="review-grid">
        <div className="panel">
          <h4><Icon name="layers" size={16}/> Thông tin chung</h4>
          <div className="kv"><span className="k">Đơn vị / App</span><span className="v">{app?.name||'—'}</span></div>
          <div className="kv"><span className="k">Lớp</span><span className="v">{lop||'(không gán)'}</span></div>
          <div className="kv"><span className="k">Tên sự kiện</span><span className="v">{name||'—'}</span></div>
          <div className="kv"><span className="k">Ảnh đại diện</span><span className="v">{img||'(chưa tải)'}</span></div>
        </div>
        <div className="panel">
          <h4><Icon name="history" size={16}/> Thời gian & cấu hình</h4>
          <div className="kv"><span className="k">Bắt đầu</span><span className="v">{fmtDt(cfg.start)}</span></div>
          <div className="kv"><span className="k">Kết thúc</span><span className="v">{fmtDt(cfg.end)}</span></div>
          <div className="kv"><span className="k">Lượt chơi / HS</span><span className="v">{cfg.luot||'—'}</span></div>
          <div className="kv"><span className="k">Thời lượng</span><span className="v">{cfg.thoiluong? cfg.thoiluong+' giây':'—'}</span></div>
        </div>
      </div>
      <div className="panel" style={{marginTop:16}}>
        <h4><Icon name="puzzle" size={16}/> Bài tập đã chọn ({picked.size}/{allKeys})</h4>
        <div className="summary-big" style={{marginTop:0}}>
          <div className="num">{picked.size}</div>
          <div className="cap">bài tập sẽ được dùng trong sự kiện</div>
        </div>
      </div>
    </div>
  );
}

// ============ Main App ============
function App(){
  const [openStep, setOpenStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);

  // step state
  const [appId, setAppId] = useState(null);
  const [lop, setLop] = useState('');
  const [name, setName] = useState('');
  const [img, setImg] = useState(null);
  const [cfg, setCfg] = useState({start:'',end:'',luot:1,thoiluong:300});
  const [picked, setPicked] = useState(new Set());

  const [phase, setPhase] = useState('review');
  const [savedId, setSavedId] = useState(null);

  const app = APPS.find(a=>a.id===appId);
  const groups = BAI_TAP_BY_APP[appId] || BAI_TAP_BY_APP.default;
  const allKeys = useMemo(()=>groups.flatMap((g,gi)=>g.items.map((_,ii)=>gi+'-'+ii)),[appId]);

  const fmtDt = s => s ? new Date(s).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}) : '';

  const summaries = [
    app ? `${app.name}${lop?` · ${lop}`:''}` : 'Chưa chọn App',
    name ? `${name}${img?' · có ảnh':''}` : 'Chưa đặt tên sự kiện',
    cfg.start && cfg.end ? `${fmtDt(cfg.start)} → ${fmtDt(cfg.end)} · ${cfg.luot} lượt × ${cfg.thoiluong}s` : 'Chưa cấu hình thời gian',
    picked.size ? `Đã chọn ${picked.size}/${allKeys.length} bài tập` : 'Chưa chọn bài tập',
    `Sẵn sàng lưu`,
  ];

  const timeValid = cfg.start && cfg.end && new Date(cfg.end) > new Date(cfg.start) && cfg.luot && cfg.thoiluong;
  const canContinue = [ !!appId, !!name, timeValid, picked.size>0, true ];

  const goHeader = i => { if(phase==='review') setOpenStep(i); };
  const advance = i => { setMaxReached(m=>Math.max(m, i+1)); setOpenStep(i+1); };

  const save = ()=>{
    setPhase('saving');
    setTimeout(()=>{ setSavedId(Math.floor(1000+Math.random()*9000)); setPhase('saved'); }, 1200);
  };

  const Actions = ({index})=>{
    if(phase==='saved') return null;
    if(index<4){
      return (
        <div className="acc-actions">
          {index>0 ? <button className="btn btn-ghost" onClick={()=>setOpenStep(index-1)}><Icon name="chevLeft" size={16}/>Quay lại</button> : <span/>}
          <button className="btn btn-primary btn-lg" disabled={!canContinue[index]} onClick={()=>advance(index)}>
            Tiếp tục<Icon name="chevRight" size={16}/>
          </button>
        </div>
      );
    }
    return (
      <div className="acc-actions">
        <button className="btn btn-ghost" onClick={()=>setOpenStep(3)} disabled={phase==='saving'}><Icon name="chevLeft" size={16}/>Quay lại</button>
        <button className="btn btn-primary btn-lg" onClick={save} disabled={phase==='saving'}>
          <Icon name="check" size={16} stroke={3}/>Lưu sự kiện
        </button>
      </div>
    );
  };

  return (
    <div className="app">
      <TopNav/>
      <div className="page" style={{maxWidth:1080}}>
        <div className="crumbs"><a href="#">Sự kiện</a> / <span>Thêm sự kiện</span></div>
        <h1 className="page-title">Thêm Sự kiện</h1>
        <p className="sec-sub" style={{marginTop:-12,marginBottom:18,fontSize:14}}>
          Điền các bước theo thứ tự. Mỗi bước hoàn thành sẽ tự thu gọn — bấm vào tiêu đề bất kỳ bước nào để xem lại hoặc chỉnh sửa.
        </p>

        <div className="acc">
          <AccItem index={0} open={openStep===0} done={maxReached>0} locked={false} summary={summaries[0]} onHeader={goHeader}>
            <Step1 appId={appId} setAppId={setAppId} lop={lop} setLop={setLop}/>
            <Actions index={0}/>
          </AccItem>

          <AccItem index={1} open={openStep===1} done={maxReached>1} locked={maxReached<1} summary={summaries[1]} onHeader={goHeader}>
            <Step2 name={name} setName={setName} img={img} setImg={setImg}/>
            <Actions index={1}/>
          </AccItem>

          <AccItem index={2} open={openStep===2} done={maxReached>2} locked={maxReached<2} summary={summaries[2]} onHeader={goHeader}>
            <Step3 cfg={cfg} setCfg={setCfg}/>
            <Actions index={2}/>
          </AccItem>

          <AccItem index={3} open={openStep===3} done={maxReached>3} locked={maxReached<3} summary={summaries[3]} onHeader={goHeader}>
            <Step4 appId={appId} picked={picked} setPicked={setPicked}/>
            <Actions index={3}/>
          </AccItem>

          <AccItem index={4} open={openStep===4} done={phase==='saved'} locked={maxReached<4} summary={summaries[4]} onHeader={goHeader}>
            <Step5 appId={appId} lop={lop} name={name} img={img} cfg={cfg} picked={picked} allKeys={allKeys.length} phase={phase} savedId={savedId}/>
            <Actions index={4}/>
          </AccItem>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
