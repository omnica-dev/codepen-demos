// Growth extras and popular add-ons share class "extra": calc() sums every checked .extra into the one-time total, itemized lines, and prefilled email.
const money=n=>'$'+n.toLocaleString();
function picked(name){return document.querySelector(`input[name="${name}"]:checked`);}
function calc(){
  const base=picked('base'),care=picked('care');
  let once=Number(base.value);const lines=[[base.dataset.name,once]];
  document.querySelectorAll('.extra:checked').forEach(e=>{once+=Number(e.value);lines.push([e.dataset.name,Number(e.value)]);});
  const monthly=Number(care.value);
  if(monthly)lines.push([care.dataset.name+' (monthly)',monthly]);
  document.getElementById('once').textContent=money(once)+(base.dataset.name.includes('Tool')?'+':'');
  document.getElementById('monthly').textContent=money(monthly)+'/mo';
  document.getElementById('lines').innerHTML=lines.map(([k,v])=>`<li><span>${k}</span><strong>${money(v)}</strong></li>`).join('');
  const body=`Hi Omnica,\n\nI built this package in your pricing estimator:\n`+lines.map(([k,v])=>`- ${k}: ${money(v)}`).join('\n')+`\n\nOne-time: ${money(once)}  Monthly: ${money(monthly)}/mo\n\nMy business / idea:\n`;
  document.getElementById('cta').href='mailto:asearerdev@gmail.com?subject='+encodeURIComponent('My Omnica build: '+base.dataset.name)+'&body='+encodeURIComponent(body);
}
document.querySelectorAll('input').forEach(el=>el.addEventListener('change',calc));calc();
