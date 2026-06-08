const { useState, useMemo } = React;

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
  default: ['Lớp 1A','Lớp 1B','Lớp 2A','Lớp 2B'],
};

const COURSES_BY_APP = {
  6: ['Tiếng Việt','Toán','Đạo Đức','Tự Nhiên & Xã Hội'],
  2: ['Triết học cơ bản','Tư duy phản biện'],
  default: ['Môn 1','Môn 2','Môn 3'],
};

function TopNav(){
  return (
    <div className="topnav">
      <div className="brand">Tool editor</div>
      <nav className="nav-links">
        <a href="#" style={{color:'var(--blue)'}}>Quản lý <Icon name="chevDown" size={14}/></a>
        <a href="#">Mã kích hoạt</a>
        <a href="#">Sự kiện</a>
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

const STEP_DEFS = [
  { title:'Tài khoản đăng nhập', desc:'Email, mật khẩu để giáo viên đăng nhập' },
  { title:'Thông tin cá nhân', desc:'Họ tên, ngày sinh, liên hệ' },
  { title:'Đơn vị / App', desc:'Chọn App giáo viên sẽ quản lý' },
  { title:'Phân quyền trong App', desc:'Lớp/Phòng ban và Môn học giáo viên được quản lý' },
  { title:'Xác nhận & tạo tài khoản', desc:'Kiểm tra lại trước khi tạo' },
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

// ============ Step 1 — Tài khoản đăng nhập ============
function Step1({account, setAccount, errors}){
  const upd = patch => setAccount(c=>({...c, ...patch}));
  return (
    <div>
      <p className="sec-sub">Email và mật khẩu để giáo viên đăng nhập vào hệ thống.</p>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Email <span style={{color:'#dc2626'}}>*</span></label>
          <input className="ctrl" type="email" placeholder="VD: gv.nguyenvana@vhg.com" value={account.email} onChange={e=>upd({email:e.target.value})}/>
          {errors.email && <div style={{color:'#dc2626',fontSize:12.5,marginTop:5}}>{errors.email}</div>}
        </div>
        <div>
          <label className="lbl-sm">Tên tài khoản đăng nhập <span style={{color:'#dc2626'}}>*</span></label>
          <input className="ctrl" placeholder="VD: gv_nguyenvana" value={account.username} onChange={e=>upd({username:e.target.value})}/>
        </div>
      </div>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Mật khẩu <span style={{color:'#dc2626'}}>*</span></label>
          <input className="ctrl" type="password" placeholder="Tối thiểu 6 ký tự" value={account.password} onChange={e=>upd({password:e.target.value})}/>
        </div>
        <div>
          <label className="lbl-sm">Nhập lại mật khẩu <span style={{color:'#dc2626'}}>*</span></label>
          <input className="ctrl" type="password" value={account.passwordRepeat} onChange={e=>upd({passwordRepeat:e.target.value})}/>
          {errors.passwordRepeat && <div style={{color:'#dc2626',fontSize:12.5,marginTop:5}}>{errors.passwordRepeat}</div>}
        </div>
      </div>
    </div>
  );
}

// ============ Step 2 — Thông tin cá nhân ============
function Step2({personal, setPersonal}){
  const upd = patch => setPersonal(c=>({...c, ...patch}));
  return (
    <div>
      <p className="sec-sub">Thông tin hiển thị cho giáo viên và các báo cáo. Số điện thoại để hệ thống liên hệ khi cần.</p>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Họ và tên</label>
          <input className="ctrl" placeholder="VD: Nguyễn Văn A" value={personal.fullname} onChange={e=>upd({fullname:e.target.value})}/>
        </div>
        <div>
          <label className="lbl-sm">Ngày sinh</label>
          <input type="date" className="ctrl" value={personal.dob} onChange={e=>upd({dob:e.target.value})}/>
        </div>
      </div>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Số điện thoại</label>
          <input className="ctrl" placeholder="VD: 0901234567" value={personal.phone} onChange={e=>upd({phone:e.target.value})}/>
        </div>
        <div>
          <label className="lbl-sm">Địa chỉ</label>
          <input className="ctrl" placeholder="VD: Số 1 phố ABC, Hà Nội" value={personal.address} onChange={e=>upd({address:e.target.value})}/>
        </div>
      </div>
    </div>
  );
}

// ============ Step 3 — Chọn App ============
function Step3({appId, setAppId}){
  return (
    <div>
      <p className="sec-sub">Chọn App / Đơn vị mà giáo viên sẽ tham gia quản lý. Sau khi chọn, bước phân quyền sẽ hiện danh sách lớp và môn học của App này.</p>
      <div className="type-grid">
        {APPS.map(a=>{
          const on = appId===a.id;
          return (
            <div className={'type-card'+(on?' on':'')} key={a.id} onClick={()=>setAppId(a.id)}>
              <div className="tc-head">
                <Check on={on} size={20}/>
                <div className="tc-ic" style={{background:'var(--blue-600)'}}><Icon name="folder" size={22}/></div>
                <div className="tc-meta">
                  <div className="tc-name">{a.name}</div>
                  <div className="tc-sub">{(CLASSES_BY_APP[a.id]||CLASSES_BY_APP.default).length} lớp · {(COURSES_BY_APP[a.id]||COURSES_BY_APP.default).length} môn</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============ Step 4 — Phân quyền ============
function Step4({appId, perm, setPerm}){
  const classes = CLASSES_BY_APP[appId] || CLASSES_BY_APP.default;
  const courses = COURSES_BY_APP[appId] || COURSES_BY_APP.default;
  const upd = (key, item)=> setPerm(p=>{
    const set = new Set(p[key]);
    set.has(item) ? set.delete(item) : set.add(item);
    return {...p, [key]:set};
  });
  const allLop = perm.lop.size===classes.length;
  const allMon = perm.mon.size===courses.length;
  return (
    <div>
      <p className="sec-sub">Chọn các Lớp/Phòng ban và Môn học giáo viên được phép quản lý.</p>

      <div style={{marginTop:14}}>
        <div className="opt-label" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span>Lớp / Phòng ban được quản lý ({perm.lop.size}/{classes.length})</span>
          <button className="btn btn-ghost" style={{height:32,fontSize:12.5}} onClick={()=> setPerm(p=>({...p, lop: allLop? new Set(): new Set(classes)}))}>
            {allLop?'Bỏ chọn tất cả':'Chọn tất cả'}
          </button>
        </div>
        <div className="opt-row" style={{gap:10}}>
          {classes.map(c=>{
            const on = perm.lop.has(c);
            return (
              <div key={c} className={'type-chip'} onClick={()=>upd('lop',c)} style={{cursor:'pointer',background:on?'var(--blue-600)':'#eef1f5',color:on?'#fff':'var(--ink-soft)',padding:'7px 14px',fontWeight:600}}>
                <Check on={on} size={16}/>{c}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{marginTop:20}}>
        <div className="opt-label" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span>Môn học / Khóa học được dạy ({perm.mon.size}/{courses.length})</span>
          <button className="btn btn-ghost" style={{height:32,fontSize:12.5}} onClick={()=> setPerm(p=>({...p, mon: allMon? new Set(): new Set(courses)}))}>
            {allMon?'Bỏ chọn tất cả':'Chọn tất cả'}
          </button>
        </div>
        <div className="opt-row" style={{gap:10}}>
          {courses.map(c=>{
            const on = perm.mon.has(c);
            return (
              <div key={c} className={'type-chip'} onClick={()=>upd('mon',c)} style={{cursor:'pointer',background:on?'#16a34a':'#eef1f5',color:on?'#fff':'var(--ink-soft)',padding:'7px 14px',fontWeight:600}}>
                <Check on={on} size={16}/>{c}
              </div>
            );
          })}
        </div>
      </div>

      {perm.lop.size===0 && perm.mon.size===0 && (
        <div className="hint-line"><Icon name="warn" size={16}/>Nên chọn ít nhất một lớp hoặc một môn học để giáo viên có quyền truy cập.</div>
      )}
    </div>
  );
}

// ============ Step 5 — Xác nhận ============
function Step5({account, personal, appId, perm, phase}){
  const app = APPS.find(a=>a.id===appId);
  if(phase==='saved') return (
    <div className="done-hero">
      <div className="ring"><Icon name="check" size={40} stroke={3}/></div>
      <h3>Đã tạo tài khoản giáo viên!</h3>
      <p>Email <b>{account.email}</b> đã được tạo và phân quyền vào App {app?.name}.</p>
    </div>
  );
  if(phase==='saving') return (
    <div className="gen-wrap" style={{padding:30,textAlign:'center'}}>
      <div className="spin" style={{width:32,height:32,margin:'0 auto 14px'}}/>
      <div style={{fontWeight:700}}>Đang tạo tài khoản…</div>
    </div>
  );

  return (
    <div>
      <p className="sec-sub">Kiểm tra lại trước khi tạo tài khoản giáo viên.</p>
      <div className="review-grid">
        <div className="panel">
          <h4><Icon name="reader" size={16}/> Tài khoản</h4>
          <div className="kv"><span className="k">Email</span><span className="v">{account.email||'—'}</span></div>
          <div className="kv"><span className="k">Tên đăng nhập</span><span className="v">{account.username||'—'}</span></div>
          <div className="kv"><span className="k">Mật khẩu</span><span className="v">{account.password? '•'.repeat(account.password.length): '—'}</span></div>
        </div>
        <div className="panel">
          <h4><Icon name="book" size={16}/> Thông tin cá nhân</h4>
          <div className="kv"><span className="k">Họ tên</span><span className="v">{personal.fullname||'(chưa nhập)'}</span></div>
          <div className="kv"><span className="k">Ngày sinh</span><span className="v">{personal.dob||'—'}</span></div>
          <div className="kv"><span className="k">SĐT</span><span className="v">{personal.phone||'—'}</span></div>
          <div className="kv"><span className="k">Địa chỉ</span><span className="v">{personal.address||'—'}</span></div>
        </div>
      </div>
      <div className="panel" style={{marginTop:16}}>
        <h4><Icon name="folder" size={16}/> App & Phân quyền</h4>
        <div className="kv"><span className="k">App</span><span className="v">{app?.name||'—'}</span></div>
        <div className="kv"><span className="k">Lớp quản lý ({perm.lop.size})</span><span className="v">{perm.lop.size? [...perm.lop].join(', '):'—'}</span></div>
        <div className="kv"><span className="k">Môn học ({perm.mon.size})</span><span className="v">{perm.mon.size? [...perm.mon].join(', '):'—'}</span></div>
      </div>
    </div>
  );
}

// ============ App root ============
function App(){
  const [openStep, setOpenStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);

  const [account, setAccount] = useState({email:'',username:'',password:'',passwordRepeat:''});
  const [personal, setPersonal] = useState({fullname:'',dob:'',phone:'',address:''});
  const [appId, setAppId] = useState(null);
  const [perm, setPerm] = useState({lop:new Set(), mon:new Set()});
  const [phase, setPhase] = useState('review');

  const errors = {};
  if(account.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.email)) errors.email = 'Email chưa hợp lệ';
  if(account.passwordRepeat && account.password!==account.passwordRepeat) errors.passwordRepeat = 'Mật khẩu nhập lại không khớp';

  const accountOk = account.email && !errors.email && account.username && account.password && account.password.length>=6 && account.password===account.passwordRepeat;

  const app = APPS.find(a=>a.id===appId);
  const summaries = [
    accountOk ? `${account.email} · ${account.username}` : 'Chưa hoàn tất tài khoản',
    personal.fullname ? `${personal.fullname}${personal.phone?` · ${personal.phone}`:''}` : 'Chưa nhập thông tin cá nhân',
    app ? app.name : 'Chưa chọn App',
    perm.lop.size+perm.mon.size>0 ? `${perm.lop.size} lớp · ${perm.mon.size} môn` : 'Chưa phân quyền',
    'Sẵn sàng tạo tài khoản',
  ];

  const canContinue = [ accountOk, true, !!appId, perm.lop.size+perm.mon.size>0, true ];

  const goHeader = i => { if(phase==='review') setOpenStep(i); };
  const advance = i => { setMaxReached(m=>Math.max(m, i+1)); setOpenStep(i+1); };

  const save = ()=>{
    setPhase('saving');
    setTimeout(()=> setPhase('saved'), 1200);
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
          <Icon name="check" size={16} stroke={3}/>Tạo tài khoản
        </button>
      </div>
    );
  };

  return (
    <div className="app">
      <TopNav/>
      <div className="page" style={{maxWidth:1080}}>
        <div className="crumbs"><a href="#">Quản lý</a> / <a href="#">Giáo viên</a> / <span>Thêm mới</span></div>
        <h1 className="page-title">Thêm Quản lý / Giáo viên</h1>
        <p className="sec-sub" style={{marginTop:-12,marginBottom:18,fontSize:14}}>
          Tạo tài khoản giáo viên qua 5 bước. Sau khi hoàn tất từng bước, các bước trước sẽ thu gọn — bấm vào để xem lại.
        </p>

        <div className="acc">
          <AccItem index={0} open={openStep===0} done={maxReached>0} locked={false} summary={summaries[0]} onHeader={goHeader}>
            <Step1 account={account} setAccount={setAccount} errors={errors}/>
            <Actions index={0}/>
          </AccItem>

          <AccItem index={1} open={openStep===1} done={maxReached>1} locked={maxReached<1} summary={summaries[1]} onHeader={goHeader}>
            <Step2 personal={personal} setPersonal={setPersonal}/>
            <Actions index={1}/>
          </AccItem>

          <AccItem index={2} open={openStep===2} done={maxReached>2} locked={maxReached<2} summary={summaries[2]} onHeader={goHeader}>
            <Step3 appId={appId} setAppId={setAppId}/>
            <Actions index={2}/>
          </AccItem>

          <AccItem index={3} open={openStep===3} done={maxReached>3} locked={maxReached<3} summary={summaries[3]} onHeader={goHeader}>
            <Step4 appId={appId} perm={perm} setPerm={setPerm}/>
            <Actions index={3}/>
          </AccItem>

          <AccItem index={4} open={openStep===4} done={phase==='saved'} locked={maxReached<4} summary={summaries[4]} onHeader={goHeader}>
            <Step5 account={account} personal={personal} appId={appId} perm={perm} phase={phase}/>
            <Actions index={4}/>
          </AccItem>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
