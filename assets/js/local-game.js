(() => {
  const root = document.querySelector('#local-game');
  if (!root) return;
  const all = s => root.querySelectorAll(s), one = s => root.querySelector(s);
  const [alice,bob] = all('.labs output'), [action,other] = all('.actions:not(#protocol) button');
  const cards = all('.states button'), wire = one('.wire'), needles = all('.needle');
  const pick = n => Math.floor(Math.random()*n);
  const modes = all('#protocol button');
  const bells = Array.from(cards, c => c.querySelector('.ket').textContent);
  const joint = one('.joint output');
  function hideBasis() {
    cards.forEach(card => {
      card.classList.remove('open');
      card.classList.add('dismissed');
    });
  }
  cards.forEach(card => {
    const show = () => {
      hideBasis();
      card.classList.remove('dismissed');
    };
    card.onpointerenter = card.onfocus = show;
    card.onclick = () => {
      const wasOpen = card.classList.contains('open');
      hideBasis();
      if (!wasOpen) {
        card.classList.remove('dismissed');
        card.classList.add('open');
      }
    };
    card.onblur = () => card.classList.remove('open');
    card.onpointerleave = e => {
      if (e.pointerType === 'mouse') card.classList.remove('open');
    };
  });
  document.addEventListener('pointerdown', e => {
    if (!one('.states').contains(e.target)) hideBasis();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') hideBasis();
  });
  let local = false, axis, state, bit, guess, matched;
  function step(message,label,fn,alt) {
    one('.note').textContent = message;
    action.textContent = label;
    action.onclick = fn;
    other.hidden = !alt;
    other.textContent = 'Measure Z';
    other.onclick = alt || null;
  }
  function clear() {
    cards.forEach(c => c.classList.remove('chosen','excluded'));
    needles.forEach(n => n.removeAttribute('transform'));
    wire.classList.remove('sent');
    one('.wire span').textContent = '1 bit';
    alice.textContent = bob.textContent = 'Waiting';
  }
  function reset() {
    clear();
    joint.textContent = 'Waiting for both qubits';
    modes.forEach((m,i) => m.setAttribute('aria-pressed',String(local === (i===1))));
    one('.labs').hidden = !local;
    one('.joint').hidden = local;
    one('#bell-help').hidden = !local;
    one('#global-help').hidden = local;
    const rule = local ? 'Alice and Bob can only measure separately and exchange messages (local operations and classical communication).' : 'Alice and Bob can measure both qubits together.';
    step(rule+' Roll a four-sided die to secretly select a Bell state.', 'Roll the die', roll);
  }
  function roll() {
    clear();
    state = pick(4);
    if (!local) {
      joint.textContent = 'Both qubits ready';
      return step('The four Bell states are mutually orthogonal in the joint space ℂ² ⊗ ℂ². Try measuring in the Bell basis.', 'Measure both qubits together',()=>{
        joint.textContent = 'Result: '+bells[state];
        cards.forEach((c,i)=>c.classList.toggle('excluded',i!==state));
        step('Only '+bells[state]+' matches this result. Check it against the die roll.', 'Reveal the die roll',reveal);
      });
    }
    alice.textContent = bob.textContent = 'Qubit ready';
    step('Alice and Bob share a two-qubit state, with each holding one qubit. How should Alice measure her qubit?', 'Measure X',()=>startBell('X'),()=>startBell('Z'));
  }
  function startBell(choice) {
    axis = choice;
    bit = pick(2);
    const result = axis==='Z' ? String(bit) : ['+','−'][bit];
    alice.textContent = axis+' → '+result;
    needles[0].setAttribute('transform','rotate('+(bit?45:-45)+' 27 29)');
    action.focus({preventScroll:true});
    step('Alice got '+result+'. All four states are still possible. Send her result to Bob.', 'Send '+result+' to Bob',()=>{
      wire.classList.add('sent');
      one('.wire span').textContent = 'Sent '+result;
      step('Alice measured in '+axis+'. Should Bob measure the same way or try the other option?', 'Measure X',()=>finishBell('X'),()=>finishBell('Z'));
    });
  }
  function finishBell(choice) {
    matched = choice===axis;
    // In Z the family determines parity. In X the relative sign does.
    const parity = i => axis==='Z' ? Math.floor(i/2) : i%2;
    const outcome = matched ? bit ^ parity(state) : pick(2);
    bob.textContent = choice+' → '+(choice==='Z'?outcome:['+','−'][outcome]);
    needles[1].setAttribute('transform','rotate('+(outcome?45:-45)+' 27 29)');
    const possible = [0,1,2,3].filter(i => !matched || parity(i)===(bit ^ outcome));
    cards.forEach((c,i)=>c.classList.toggle('excluded',!possible.includes(i)));
    guess = possible[pick(possible.length)];
    action.focus({preventScroll:true});
    const info = matched ? 'They measured the same way and ruled out two states.' : 'They measured in different ways, so all four states are still possible.';
    step(info+' They guess '+bells[guess]+' ('+(100/possible.length)+'% chance).','Reveal the die roll',reveal);
  }
  function reveal() {
    cards[state].classList.add('chosen');
    const sent = 'You rolled '+(state+1)+' and sent '+bells[state]+'. ';
    const result = !local ? 'Correct! A joint Bell measurement always identifies the state.' :
      (guess===state?'Correct guess! ':'They guessed '+bells[guess]+'. ')+
      (matched?'They narrowed it down to two. The rest was luck.':'Try measuring the same way next time to rule out two states.');
    step(sent+result,'Roll again',roll);
  }
  modes.forEach((m,i)=>m.onclick=()=>{local=i===1;reset();});
  one('.reset').onclick = reset;
  reset();
})();
