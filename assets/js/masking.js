(() => {
  const lab = document.querySelector('#mask-lab');
  if (!lab) return;
  const buttons = lab.querySelectorAll('.choices button');
  const get = selector => lab.querySelector(selector);
  function stateRow(label,expression) {
    return '<small>'+label+'</small><div class="math">'+expression+'</div>';
  }
  function reset() {
    buttons.forEach(button => button.setAttribute('aria-pressed','false'));
    get('.selection').hidden = true;
    get('.results').hidden = true;
  }
  function render(z) {
    get('.selection').hidden = false;
    get('.results').hidden = true;
    get('.apply').hidden = false;
    get('.apply').textContent = z ? 'Apply masker' : 'Apply masker to an example input';
    get('.apply').onclick = () => apply(z);
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===Number(z))));
    const m = z ? 'M<sub>Z</sub>' : 'M<sub>X</sub>';
    get('.equations').innerHTML = '<span>'+m+'|'+(z?'0':'+')+'⟩ = |00⟩</span><span>'+m+'|'+(z?'1':'−')+'⟩ = |11⟩</span>';
  }
  function apply(z) {
    get('.apply').hidden = true;
    get('.results').hidden = false;
    get('.definition').textContent = z
      ? 'The phase flip changes the sign of c but leaves p unchanged.'
      : 'Try ρ = |+⟩⟨+|. The identity leaves |+⟩ unchanged, while the phase flip turns it into |−⟩.';
    const mixture = '<span class="ket-term">p|0⟩⟨0|</span> <span class="ket-term">+ (1 − p)|1⟩⟨1|</span>';
    const rows = stateRow('Identity',z ? mixture : '|0⟩⟨0|') +
      stateRow('Phase flip',z ? mixture : '|1⟩⟨1|');
    lab.querySelectorAll('.view').forEach((view,index)=>{
      const party = index===0 ? 'A' : 'B';
      const rho = channel => '<span class="rho-label"><i>ρ</i><sup>('+channel+')</sup><sub>'+party+'</sub></span>';
      const comparison = '<div class="comparison">'+rho('id')+(z?' = ':' ≠ ')+rho('Z')+'</div>';
      view.innerHTML=view.querySelector('b').outerHTML+rows+comparison;
    });
    get('.result').textContent = z?'Masked for every input':'Not a masker for this channel set';
    get('.reason').textContent = z
      ? 'The phase flip leaves both local states unchanged. Neither Alice nor Bob can tell which channel acted by looking at their qubit alone.'
      : 'Each person receives |0⟩ for the identity and |1⟩ for the phase flip. This one example rules out masking for all inputs.';
  }
  buttons.forEach((button,i)=>button.onclick=()=>render(i===1));
  get('.reset').onclick = reset;
  reset();
})();
