/* Screen: Auth */
import React from 'react';
import A from '../../design-system';
var h = React.createElement;

export default {w:1280,g:"Pages \u00b7 1 Student",css:"html,body{margin:0}body{padding:24px;background:var(--bg);font-family:var(--ah-font-text);color:var(--ink)}.row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}\nbody{padding:0!important;background:var(--bg)!important}\n.grid{display:grid;gap:16px}\n.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}\n.stack{display:flex;flex-direction:column;gap:12px}\n.spread{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}\n.h2{font:900 22px/30px var(--ah-font-display);letter-spacing:-.01em;margin:0}\n.h3{font:800 17px/24px var(--ah-font-display);margin:0}\n.muted{color:var(--ink-secondary)}\n.pk{font:800 14px/1 var(--ah-font-display);color:var(--ink-secondary);margin-right:10px}\n.passage{font:400 18px/32px var(--ah-font-text);color:var(--ink);max-width:68ch}\n.passage p{margin:0 0 20px}\n.q{font:600 16px/26px var(--ah-font-text);margin:0 0 12px}\n.list-row{display:flex;align-items:center;gap:14px;padding:14px 16px;border-bottom:1px solid var(--border)}\n.list-row:last-child{border-bottom:0}\n.kv{display:flex;flex-direction:column;gap:2px}.kv b{font:900 22px/28px var(--ah-font-display)}.kv span{font:600 13px/18px var(--ah-font-text);color:var(--ink-secondary)}\n.chip-btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--border-strong);background:var(--surface);font:700 13px/1 var(--ah-font-text);color:var(--ink);cursor:pointer}\n.chip-btn[aria-pressed=\"true\"]{background:var(--navy-900);border-color:var(--navy-900);color:#fff}\n\n.auth{width:100%;max-width:440px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-xl);padding:32px;box-shadow:var(--shadow-md)}\n.gmark{width:20px;height:20px;border-radius:50%;border:1.5px solid var(--border-strong);display:inline-grid;place-items:center;font:900 12px/1 var(--ah-font-display);color:var(--ink)}\n.or{display:flex;align-items:center;gap:12px;margin:18px 0;color:var(--ink-tertiary);font:600 13px/1 var(--ah-font-text)}\n.or::before,.or::after{content:\"\";flex:1;height:1px;background:var(--border)}\n",r:function(){return (h(A.LangProvider,{defaultLang:'vi'},h(function Page(){ var t=A.useT(); var lang=A.useLang().lang; var CX=window.__PX_CTX||{};
var v = React.useState(CX.authView || 'login'); var V = v[0];
var head = {login:[t('Chào mừng trở lại!','Welcome back!'),t('Đăng nhập để học tiếp từ chỗ bạn dừng.','Log in to pick up where you left off.'),'default'],
            register:[t('Bắt đầu từ bước nhỏ','Let’s start small'),t('Tạo tài khoản miễn phí trong 30 giây.','Create a free account in 30 seconds.'),'achievement'],
            forgot:[t('Quên mật khẩu?','Forgot your password?'),t('Nhập email, chúng mình gửi link đặt lại cho bạn.','Enter your email and we’ll send a reset link.'),'relaxed'],
            sent:[t('Kiểm tra email nhé','Check your email'),t('Link đặt lại mật khẩu đã gửi tới linh@example.com. Link có hiệu lực trong 30 phút.','We sent a reset link to linh@example.com. It works for 30 minutes.'),'ai'],
            reset:[t('Đặt mật khẩu mới','Set a new password'),t('Mở từ link trong email. Mật khẩu mới dùng cho lần đăng nhập sau.','Opened from the email link. Use it next time you log in.'),'exam'],
            done:[t('Đổi mật khẩu thành công','Password changed'),t('Bạn có thể đăng nhập bằng mật khẩu mới ngay bây giờ.','You can log in with your new password now.'),'achievement']}[V];
function lk(label,to){return h('a',{className:'ah-link',href:'#',onClick:function(e){e.preventDefault();v[1](to);}},label);}
return h('div',{style:{minHeight:760,background:'var(--warm-50)',display:'flex',flexDirection:'column'}},
  h('header',{className:'spread',style:{padding:'20px 32px'}},h(A.Logo,{height:32,href:'/'}),h(A.LangSwitch,{compact:true})),
  h('main',{style:{flex:1,display:'grid',placeItems:'center',padding:'8px 24px 40px'}},
    h('div',{className:'auth'},
      h('div',{style:{display:'flex',gap:12,alignItems:'center',marginBottom:20}},h(A.Mascot,{state:head[2],size:60}),h('div',null,h('h1',{className:'h2'},head[0]),h('p',{className:'ah-hint',style:{margin:'2px 0 0',fontSize:14}},head[1]))),
      V==='login'||V==='register' ? h('button',{type:'button',className:'ah-btn ah-btn-secondary ah-btn-block'},h('span',{className:'gmark','aria-hidden':true},'G'),t('Tiếp tục với Google','Continue with Google')) : null,
      V==='login'||V==='register' ? h('div',{className:'or'},h('span',null,t('hoặc','or'))) : null,
      V==='sent' ? h('div',{className:'stack',style:{gap:12}},h(A.Button,{block:true,size:'lg',variant:'secondary',icon:'mail',onClick:function(){v[1]('reset');}},t('Mở link trong email','Open the link in the email')),h('p',{className:'ah-hint',style:{textAlign:'center',margin:0,fontSize:14}},t('Chưa nhận được? Kiểm tra mục Spam hoặc ','Didn’t get it? Check Spam or '),lk(t('gửi lại','send again'),'sent'))) :
      V==='reset' ? h('div',{className:'stack',style:{gap:16}},h(A.Input,{label:t('Mật khẩu mới','New password'),type:'password',defaultValue:'aimhigh2027',hint:t('Ít nhất 8 ký tự, nên có cả chữ và số.','At least 8 characters, ideally letters and numbers.')}),h(A.Input,{label:t('Nhập lại mật khẩu mới','Confirm new password'),type:'password',defaultValue:'aimhigh2027'}),h(A.Button,{block:true,size:'lg',onClick:function(){v[1]('done');}},t('Lưu mật khẩu mới','Save new password'))) :
      V==='done' ? h(A.Button,{block:true,size:'lg',icon:'log-in',onClick:function(){v[1]('login');}},t('Về trang đăng nhập','Back to log in')) :
      h('div',{className:'stack',style:{gap:16}},
        V==='register' ? h(A.Input,{label:t('Họ và tên','Full name'),placeholder:'Trần Linh'}) : null,
        h(A.Input,{label:'Email',type:'email',defaultValue:V==='login'?'linh@example.com':'',placeholder:'linh@example.com'}),
        V!=='forgot' ? h(A.Input,{label:t('Mật khẩu','Password'),type:'password',defaultValue:V==='login'?'aimhigh2026':'',placeholder:'••••••••',hint:V==='register'?t('Ít nhất 8 ký tự.','At least 8 characters.'):undefined}) : null,
        V==='login' ? h('div',{className:'spread'},h(A.Checkbox,{label:t('Ghi nhớ đăng nhập','Remember me'),defaultChecked:true}),lk(t('Quên mật khẩu?','Forgot password?'),'forgot')) : null,
        V==='register' ? h(A.Checkbox,{label:t('Tôi đồng ý với Điều khoản và Chính sách quyền riêng tư','I agree to the Terms and Privacy Policy'),defaultChecked:true}) : null,
        V==='forgot' ? h(A.Button,{block:true,size:'lg',onClick:function(){v[1]('sent');}},t('Gửi link đặt lại','Send reset link')) :
          h(A.Button,{block:true,size:'lg'},V==='login'?t('Đăng nhập','Log in'):t('Tạo tài khoản','Create account'))),
      h('p',{className:'ah-hint',style:{textAlign:'center',margin:'20px 0 0',fontSize:14}},
        V==='login'?[t('Chưa có tài khoản? ','New here? '),h('span',{key:'a'},lk(t('Đăng ký miễn phí','Sign up free'),'register'))]:
        V==='register'?[t('Đã có tài khoản? ','Already have an account? '),h('span',{key:'a'},lk(t('Đăng nhập','Log in'),'login'))]:
        V==='done'?null:lk(t('← Quay lại đăng nhập','← Back to log in'),'login')))));
})));}};
