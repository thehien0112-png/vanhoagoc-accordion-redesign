const { useState } = React;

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
  default: ['Lớp 1A','Lớp 1B','Lớp 2A','Lớp 2B'],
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
  { title:'Tài khoản đăng nhập', desc:'Tên đăng nhập, mật khẩu và email' },
  { title:'Thông tin cá nhân', desc:'Họ tên, ngày sinh, địa chỉ' },
  { title:'Đơn vị & Lớp', desc:'Chọn App và lớp/phòng ban học sinh thuộc về' },
  { title:'Xác nhận & tạo', desc:'Kiểm tra lại và tạo tài khoản' },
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

function Step1({account, setAccount, errors}){
  const upd = patch => setAccount(c=>({...c, ...patch}));
  return (
    <div>
      <p className="sec-sub">Tên đăng nhập có thể là số điện thoại hoặc tên gợi nhớ. Mật khẩu tối thiểu 6 ký tự.</p>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Tên tài khoản <span style={{color:'#dc2626'}}>*</span></label>
          <input className="ctrl" placeholder="VD: 0901234567" value={account.username} onChange={e=>upd({username:e.target.value})}/>
        </div>
        <div>
          <label className="lbl-sm">Email <span style={{color:'#dc2626'}}>*</span></label>
          <input className="ctrl" type="email" placeholder="VD: hs.an@vhg.com" value={account.email} onChange={e=>upd({email:e.target.value})}/>
          {errors.email && <div style={{color:'#dc2626',fontSize:12.5,marginTop:5}}>{errors.email}</div>}
        </div>
      </div>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Mật khẩu <span style={{color:'#dc2626'}}>*</span></label>
          <input className="ctrl" type="password" value={account.password} onChange={e=>upd({password:e.target.value})}/>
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

function Step2({personal, setPersonal}){
  const upd = patch => setPersonal(c=>({...c, ...patch}));
  return (
    <div>
      <p className="sec-sub">Thông tin cá nhân học sinh / nhân viên. Họ tên sẽ hiển thị trong bảng điểm và báo cáo.</p>
      <div className="field-row">
        <div>
          <label className="lbl-sm">Họ và tên</label>
          <input className="ctrl" placeholder="VD: Trần Bảo An" value={personal.fullname} onChange={e=>upd({fullname:e.target.value})}/>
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
          <input className="ctrl" placeholder="VD: 123 Trần Phú, Hà Nội" value={personal.address} onChange={e=>upd({address:e.target.value})}/>
        </div>
      </div>
    </div>
  );
}

function Step3({appId, setAppId, lop, setLop}){
  const classes = CLASSES_BY_APP[appId] || CLASSES_BY_APP.default;
  return (
    <div>
      <p className="sec-sub">Chọn App và lớp/phòng ban học sinh thuộc về. Học sinh sẽ thấy các bài tập, sự kiện trong lớp đã chọn.</p>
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
            <option value="">— Chọn lớp —</option>
            {classes.map(c=><option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      {appId && (
        <div className="hint-line" style={{color:'#15803d',background:'#eefaf1',borderColor:'#cdeed6'}}>
          <Icon name="check" size={16} stroke={3}/>
          Đã chọn App <b style={{margin:'0 3px'}}>{APPS.find(a=>a.id===appId).name}</b>. Có <b style={{margin:'0 3px'}}>{classes.length}</b> lớp khả dụng.
        </div>
      )}
    </div>
  );
}

function Step4({account, personal, appId, lop, phase}){
  const app = APPS.find(a=>a.id===appId);
  if(phase==='saved') return (
    <div className="done-hero">
      <div className="ring"><Icon name="check" size={40} stroke={3}/></div>
      <h3>Đã tạo tài khoản học sinh!</h3>
      <p>Tài khoản <b>{account.username}</b> đã được thêm vào {app?.name}{lop?` — ${lop}`:''}.</p>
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
      <p className="sec-sub">Kiểm tra lại trước khi tạo tài khoản.</p>
      <div className="review-grid">
        <div className="panel">
          <h4><Icon name="reader" size={16}/> Tài khoản</h4>
          <div className="kv"><span className="k">Tên đăng nhập</span><span className="v">{account.username||'—'}</span></div>
          <div className="kv"><span className="k">Email</span><span className="v">{account.email||'—'}</span></div>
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
        <h4><Icon name="folder" size={16}/> Đơn vị</h4>
        <div className="kv"><span className="k">App</span><span className="v">{app?.name||'—'}</span></div>
        <div className="kv"><span className="k">Lớp / Phòng ban</span><span className="v">{lop||'(chưa gán)'}</span></div>
      </div>
    </div>
  );
}

function App(){
  const [openStep, setOpenStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);

  const [account, setAccount] = useState({username:'',email:'',password:'',passwordRepeat:''});
  const [personal, setPersonal] = useState({fullname:'',dob:'',phone:'',address:''});
  const [appId, setAppId] = useState(null);
  const [lop, setLop] = useState('');
  const [phase, setPhase] = useState('review');

  const errors = {};
  if(account.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.email)) errors.email = 'Email chưa hợp lệ';
  if(account.passwordRepeat && account.password!==account.passwordRepeat) errors.passwordRepeat = 'Mật khẩu nhập lại không khớp';

  const accountOk = account.username && account.email && !errors.email && account.password && account.password.length>=6 && account.password===account.passwordRepeat;

  const app = APPS.find(a=>a.id===appId);
  const summaries = [
    accountOk ? `${account.username} · ${account.email}` : 'Chưa hoàn tất tài khoản',
    personal.fullname ? `${personal.fullname}${personal.dob?` · ${personal.dob}`:''}` : 'Chưa nhập thông tin cá nhân',
    app ? `${app.name}${lop?` — ${lop}`:''}` : 'Chưa chọn App',
    'Sẵn sàng tạo tài khoản',
  ];

  const canContinue = [ accountOk, true, !!appId, true ];

  const goHeader = i => { if(phase==='review') setOpenStep(i); };
  const advance = i => { setMaxReached(m=>Math.max(m, i+1)); setOpenStep(i+1); };
  const save = ()=>{ setPhase('saving'); setTimeout(()=>setPhase('saved'),1200); };

  const Actions = ({index})=>{
    if(phase==='saved') return null;
    if(index<3){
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
        <button className="btn btn-ghost" onClick={()=>setOpenStep(2)} disabled={phase==='saving'}><Icon name="chevLeft" size={16}/>Quay lại</button>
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
        <div className="crumbs"><a href="#">Quản lý</a> / <a href="#">Nhân viên/Học sinh</a> / <span>Thêm mới</span></div>
        <h1 className="page-title">Thêm Nhân viên / Học sinh</h1>
        <p className="sec-sub" style={{marginTop:-12,marginBottom:18,fontSize:14}}>
          Tạo tài khoản qua 4 bước. Mỗi bước hoàn thành sẽ thu gọn — bấm vào tiêu đề để mở lại xem/sửa bất cứ lúc nào.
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
            <Step3 appId={appId} setAppId={setAppId} lop={lop} setLop={setLop}/>
            <Actions index={2}/>
          </AccItem>

          <AccItem index={3} open={openStep===3} done={phase==='saved'} locked={maxReached<3} summary={summaries[3]} onHeader={goHeader}>
            <Step4 account={account} personal={personal} appId={appId} lop={lop} phase={phase}/>
            <Actions index={3}/>
          </AccItem>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
