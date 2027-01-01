const $=id=>document.getElementById(id);
const money=n=>'$'+Math.round(n).toLocaleString();
function calc(){
  const sqft=Number($('sqft').value);
  const valid=sqft>=300&&sqft<=10000;
  $('err').textContent=valid?'':'Enter a size between 300 and 10,000 sq ft.';
  if(!valid){$('total').textContent='—';$('lines').innerHTML='';return;}
  const base={clean:95,deep:175,move:210}[$('service').value];
  const rooms=(Number($('beds').value)-1)*22+(Number($('baths').value)-1)*28;
  const size=Math.max(0,(sqft-1000))*0.045;
  let sub=base+rooms+size; const lines=[['Base service',base],['Bedrooms & bathrooms',rooms],['Size adjustment',size]];
  document.querySelectorAll('.addon:checked').forEach(a=>{sub+=Number(a.value);lines.push([a.dataset.name,Number(a.value)]);});
  const mult=Number($('freq').value), total=sub*mult;
  if(mult<1)lines.push(['Frequency savings',-(sub-total)]);
  $('total').textContent=money(total);
  $('per').textContent=($('freq').selectedIndex===0?'one-time visit':'per visit')+' · example pricing';
  $('lines').innerHTML=lines.map(([k,v])=>`<li><span>${k}</span><strong>${v<0?'−':''}${money(Math.abs(v))}</strong></li>`).join('');
}
document.querySelectorAll('select,input').forEach(el=>el.addEventListener('input',calc));calc();
