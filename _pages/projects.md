---
layout: page
title: Research
permalink: /research/
nav: true
nav_order: 2
---

<style>
#local-game {margin:1.75rem auto 2.5rem;}
#quantum-channel-masking {border-top:1px solid var(--global-divider-color);padding-top:2rem;}
#masking-diagram {margin:1.6rem auto; background:#fff; padding:clamp(12px,3vw,28px); border-radius:8px;}
#masking-diagram img {width:100%;height:auto;display:block;}
#masking-diagram .second-panel {display:none;}
@media (max-width:600px) {
  #masking-diagram .panel {display:block;overflow:hidden;}
  #masking-diagram img {width:200%;max-width:none;}
  #masking-diagram .second-panel {margin-top:1.25rem;}
  #masking-diagram .second-panel img {transform:translateX(-50%);}
}
</style>

## Quantum State Discrimination

Suppose someone prepares a quantum system in one of several known states but doesn’t tell you which one. How well can you identify it? I study how the answer changes when two people each hold part of the system and can only measure their own part. Even when they can exchange unlimited classical messages, they may still be unable to identify the state they received with certainty.

One application in quantum cryptography is [quantum data hiding](https://arxiv.org/abs/quant-ph/0011042). A sender can encode a secret bit in a shared quantum state so that two people measuring their parts separately learn very little about the bit, even if they compare results. If they bring their parts together, a joint measurement can reveal the bit with certainty.

Try the four Bell states below. In **Global** mode, Alice and Bob measure both qubits together. In **LOCC** mode, they use local operations and classical communication. Can they still identify the state every time?

{% include local-game.html %}

## Quantum Channel Masking

A quantum channel describes how a quantum system changes, for example when noise affects a qubit. Can we hide which channel acted on a system while preserving that information in the system as a whole?

<figure id="masking-diagram">
  <span class="panel"><img src="{{ '/assets/img/channel-masking.png' | relative_url }}" width="1888" height="316" loading="lazy" alt="Two channel masking diagrams showing a quantum channel followed by a masking operation M and its output subsystems."></span>
  <span class="panel second-panel" aria-hidden="true"><img src="{{ '/assets/img/channel-masking.png' | relative_url }}" width="1888" height="316" loading="lazy" alt=""></span>
</figure>

In [Quantum channel masking](https://journals.aps.org/pra/abstract/10.1103/5r9z-k5qn), Hailey Murray, Eric Chitambar, and I studied when this is possible. The idea is to distribute information about the channel across several parts of a system so that each part, viewed on its own, looks the same regardless of which channel acted. The masking must also be reversible, so a joint operation on all the parts can recover the original output of the channel.

{% include masking.html %}
