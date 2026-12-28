---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

<!-- I am a first-year CS Ph.D. student at the University of Maryland <img src="/images/umd.webp" width="64" height="64" decoding="async" alt="" class="inline-logo">, working with [Prof. Furong Huang](https://furong-huang.com/) and collaborating with [Prof. Sarah Wiegreffe](https://sarahwie.github.io/). I received my master’s degree from the University of Pennsylvania <img src="/images/upenn.webp" width="64" height="55" decoding="async" alt="" class="inline-logo">, where I worked with [Prof. Chris Callison-Burch](https://www.cis.upenn.edu/~ccb/), [Prof. Lyle Ungar](https://www.cis.upenn.edu/~ungar/), [Delip Rao](https://deliprao.com/), and [Dr. Xiaodong Yu](https://www.xiaodongyu.me/). I will serve as an Associate Chair for ICML 2027. In Summer 2027, I will intern at <img src="/images/google.webp" width="64" height="64" decoding="async" alt="" class="inline-logo"> Google in Sunnyvale, CA.

**Goal:** Make understanding LLMs a practical way to improve LLMs.

**Research:** Actionable Mechanistic Interpretability ·  · LLMs Agents

My past work spans three complementary directions: -->

I am a Ph.D. student in Computer Science at the University of Maryland <img src="/images/umd.webp" width="64" height="64" decoding="async" alt="" class="inline-logo">, advised by [Furong Huang](https://furong-huang.com/) and working closely with [Sarah Wiegreffe](https://sarahwie.github.io/).

My research lies at the intersection of **mechanistic interpretability, model adaptation, and AI agents**. I am interested in how understanding the internal mechanisms of language models can help us improve them and, ultimately, help them improve themselves.

Previously, I received my master’s degree from the University of Pennsylvania <img src="/images/upenn.webp" width="64" height="55" decoding="async" alt="" class="inline-logo">, where I worked with [Chris Callison-Burch](https://www.cis.upenn.edu/~ccb/), [Lyle Ungar](https://www.cis.upenn.edu/~ungar/), [Delip Rao](https://deliprao.com/), and [Xiaodong Yu](https://www.xiaodongyu.me/).

I will serve as an Associate Chair for ICML 2027 and spend summer 2027 at <img src="/images/google.webp" width="64" height="64" decoding="async" alt="" class="inline-logo"> Google in Sunnyvale, CA.

*Make understanding AI a practical way to improve AI.*

My research spans three complementary directions:

<div style="display: flex; gap: 2em; align-items: flex-start; margin: 2em 0; flex-wrap: wrap;">
  <div style="flex: 1; min-width: min(300px, 100%); max-width: 500px;">
    <img src="/images/research-pipeline.webp" alt="Research directions: Actionable MI, Model Adaptation, and Agent RSI & Interpretability" style="width: 100%; height: auto; border-radius: 8px; box-shadow: 0 1px 5px rgba(0,0,0,0.06);" width="1024" height="1024" decoding="async">
    <p style="margin-top: 0.5em; color: #666; font-size: 0.9em; font-style: italic; text-align: center;">If I become a PI in the future, I will found the Effective Efficient Explainable (E<sup>3</sup>) AI Lab.</p>
  </div>
  <div style="flex: 1; min-width: min(300px, 100%);">
    <ul style="list-style: none; padding-left: 0; margin: 0;">
      <li style="margin-bottom: 1.5em;">
        <strong>1. Mechanism-driven Understanding and Optimization</strong>: I study the internals of LLMs and VLMs. I believe interpretability should help us optimize and control models, not just describe them after the fact. Recent work includes revisiting ICA as a compact first lens for exploring interpretable directions in LLM activations without training another sparse dictionary (<a href="https://liusida.github.io/ica-lens-paper/">ICALens, ICLR 2027</a>), understanding why attention sinks emerge and how to steer them (<a href="https://arxiv.org/abs/2505.11739">ZeroTuning, ICLR 2026</a>), diagnosing comprehension failures through the lens of attention (<a href="https://arxiv.org/abs/2504.09402v2">SSR, ICASSP 2026</a>), and organizing actionable mechanistic interpretability in LLMs into a unified framework (<a href="https://arxiv.org/abs/2601.14004">Locate, Steer, and Improve, ACL 2026</a>).<br>
        <!-- <span style="color: red;">(More: <a href="#why-i-care-about-interpretability" style="color: red;">Why I care about interpretability</a>)</span> -->
         <span style="font-size: 0.95em; color: #6B7280;">
          (<a href="#why-i-care-about-interpretability" style="color: #5B6E91;">Why I care about interpretability</a>)
        </span>
      </li>
      <li>
        <strong>2. Model Adaptation and Alignment</strong>: I adapt foundation models into domain experts for settings where general models still struggle. I’m also interested in how looped transformers and weight-space programming can give models new skills. Recent work includes the first fully LaTeX-derived layout annotation pipeline for large-scale document understanding (<a href="https://www.cis.upenn.edu/~ccb/publications/latex2layout.pdf">LaTeX2Layout, AAAI 2026</a>), LLM-based systems for million-token malicious code analysis (<a href="https://arxiv.org/abs/2504.13811v3">WebShell Detection, COLM 2025</a>; <a href="https://arxiv.org/abs/2512.05288">WebShell Classification, AAAI 2026</a>), and a compact, reliable verifier for scientific claims (<a href="https://arxiv.org/abs/2604.01652">ThinknCheck, NLDB 2026</a>).<br>
        <span style="font-size: 0.95em; color: #6B7280;">
          (<a href="#why-i-care-about-model-adaptation" style="color: #5B6E91;">Why I care about model adaptation</a>)
        </span>
      </li>
      <li style="margin-top: 1.5em;">
        <strong>3. AI Agents and Self-Evolution</strong>: I study how agents adapt during a task and how reliably we can steer them. <a href="https://arxiv.org/abs/2611.05139">Meta²</a> learns reusable guidance for adapting an agent’s harness mid-run. <a href="https://arxiv.org/abs/2610.27295">RealControlBench</a> tests whether steering achieves the intended behavior while preserving task performance.
      </li>
    </ul>
  </div>
</div>

<!-- You can find my publications on <a href='https://scholar.google.com.hk/citations?user=PEJ5x3EAAAAJ'> Google Scholar</a>. -->

If our research interests align and you would like to collaborate, ask for advice, or explore mentorship, please send me an email at **feijhan[at]umd.edu** (it's <span id="contact-local-time" data-timezone="{{ site.contact_timezone | default: 'China' }}">—</span> for me right now).

{% include sections/news.md %}

<h2 class="section-heading">Why I'm excited about these problems</h2>

<span id="why-i-care-about-interpretability"></span>
<details>
<summary><strong>Why I care about interpretability</strong></summary>
<div markdown="1">

<div markdown="1"><details>
<summary><strong>My current views</strong></summary>
<div><div style="margin: .8em 0 1.2em; padding: 1em 1.4em; background: #f8f9fb; border-left: 3px solid #d1d5db; border-radius: 6px; color: #4b5563; font-size: 0.95em; line-height: 1.7;">
<strong>My bets for interpretability in 2027</strong>
<ol style="margin: .6em 0 0; padding-left: 1.4em;">
  <li style="margin-bottom: .8em;"><strong>Start with the model’s own components.</strong> Goodfire’s work on <a href="https://www.goodfire.com/research/neuron-based-attention-might-just-work">attention</a> and <a href="https://www.goodfire.com/research/neurons-as-an-interpretable-basis">MLP neurons</a> makes me optimistic about using both to debug agents. When an agent picks the wrong tool, I’d like to trace that decision through the model without first training a large sparse autoencoder.</li>
  <li style="margin-bottom: .8em;"><strong>Finding something to interpret has never felt like the bottleneck to me.</strong> The hard parts are labeling features accurately at scale, testing whether those labels hold up on new inputs, and turning what we learn into measurable gains in model performance.</li>
  <li style="margin-bottom: .8em;"><strong>Make mechanistic interpretability actionable.</strong> I <a href="https://x.com/feijianghan/status/2129019557012557828">joked on X</a> that doing pure mech interp might be a pretty good way to end up unemployed.</li>
  <li><strong>Study failures as they emerge.</strong> I see more promise in understanding what a model will learn from its data and <a href="https://www.goodfire.com/research/mechanistic-shaping">shaping what it learns during training</a> than in waiting for the final checkpoint. Before a training run, can we predict which examples will teach the model to flatter its users?</li>
</ol>
</div></div>
</details>

TLDR: I care about explanations because they can do two things: (1) help us trust models in practice, (2) help us design better models without relying only on trial and error.

For me, interpretability starts with curiosity. I like looking at a model and asking: why did that happen?

There is a small joy in that moment. It feels a bit like watching insects as a kid. You stare for long enough, something weird happens, and suddenly there is a pattern you did not see before.

More practically, interpretability also serves a long-term goal: building AI systems that are genuinely reliable, possibly all the way to AGI or even ASI.

- If scaling eventually leads to AGI, we may get extremely capable black-box systems. Then the key question becomes safety and alignment. How do we ensure a superintelligent model consistently acts in good faith and does not quietly deceive people or cause harm?
- If scaling alone is not enough, interpretability becomes a scientific problem. Why do these models work at all? What actually drives their behavior? Which parts come from data, architecture, training dynamics, or post-training?

I often think about how physics matured. First came careful observations (Tycho Brahe). Then hypotheses (Kepler). Then principles (Newton). AI has made huge empirical progress, and I really like the current mechanistic interpretability line of work: logit lens analyses, sparse autoencoders, circuit discovery, and the recent work from Anthropic. But we are still far from that Newton stage.

The questions I want to ask are closer to training dynamics and model architecture. Why do compositional features and circuits appear after training? Why do we sometimes see sparsity, low-rank structure, or cleanly separated factors inside a model? Can we explain these outcomes from gradient-based learning, instead of only opening the model after training and collecting evidence?

My hope is that interpretability can slowly move from biology-style observation to physics-style reasoning. 
In the near term, I care most about making interpretability actionable. A good explanation should help us localize the issue, steer the behavior, and improve the model.

<div style="margin: 2em 0; text-align: center;">
  <img src="/images/llm_interpretability_overview.webp" alt="Actionable Mechanistic Interpretability Framework" style="width: 100%; max-width: 900px; height: auto; border-radius: 8px; box-shadow: 0 1px 5px rgba(0,0,0,0.06);" width="1344" height="715" decoding="async" loading="lazy">
  <p style="margin-top: 0.8em; color: #666; font-size: 0.9em; font-style: italic; max-width: 900px; margin-left: auto; margin-right: auto;">Actionable Mechanistic Interpretability: From Localizing and Steering to Model Improvement<br><span style="font-size: 0.85em;">(Figure from the survey "Locate, Steer, and Improve: A Practical Survey of Actionable Mechanistic Interpretability in Large Language Models")</span></p>
</div>

</div>
</details>



<span id="why-i-care-about-model-adaptation"></span>
<details>
<summary><strong>Why I care about model adaptation</strong></summary>
<div markdown="1">

<details>
<summary><strong>My current views</strong></summary>
<div><div style="margin: .8em 0 1.2em; padding: 1em 1.4em; background: #f8f9fb; border-left: 3px solid #d1d5db; border-radius: 6px; color: #4b5563; font-size: 0.95em; line-height: 1.7;">
My current interest leans toward scientific understanding with LLMs: processing millions-page papers, conducting deep research, parsing PDF documents, verifying scientific claims, and building AI scientists and reviewers. I do not think LLMs are always the elegant solution for any application. Traditional deep learning models already handle many of tasks reasonably well. I prefer to focus on problems where prior methods were nearly unworkable and where LLMs can genuinely move the needle from failing to competitive or strong. 
More recently, I have also become interested in looped transformers. <a href="https://docs.z.ai/guides/llm/glm-5.4">GLM-5.4</a> and <a href="https://x.com/elonmusk/status/2136222634945790377">xAI’s choice of a looped model for Grok 4.8</a> make me curious about the training side. When a model learns to reuse the same layers, what does it learn to do differently on the second pass?
</div></div>
</details>

The other question I keep coming back to is adaptation.

Scaling has worked, but the returns may slow down. It is unlikely that every new GPT-n will feel as dramatic as earlier leaps. At the same time, we have already had LLMs in the real world for several years, yet there are still many specialized tasks they cannot do well. Pretraining will never perfectly cover every niche, workflow, or kind of expertise.

So I care about a practical question: how do we turn a strong base model into a system that is actually useful for a specific need?

I think about this in two layers, as illustrated below:

<div style="margin: 2em 0; text-align: center;">
  <img src="/images/model_adaptation_overview.webp" alt="Model Adaptation Overview" style="width: 100%; max-width: 900px; height: auto; border-radius: 8px; box-shadow: 0 1px 5px rgba(0,0,0,0.06);" width="1433" height="790" decoding="async" loading="lazy">
  <p style="margin-top: 0.8em; color: #666; font-size: 0.9em; font-style: italic; max-width: 900px; margin-left: auto; margin-right: auto;">Novelty in Model Adaptation: Task-Specific vs Task-Agnostic Approaches</p>
</div>

The first layer is the general adaptation pipeline. Rich Sutton's [The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html) still feels relevant in the LLM era: methods that make good use of compute, search, and learning tend to win over hand-crafted priors. With that in mind, I want to improve the task-agnostic pipeline. That includes post-training methods like SFT, RL, and distillation; inference efficiency methods such as quantization, pruning, layer skipping, and routing; and system components like retrieval, evaluation, and benchmarks, because the workflow around a model often matters as much as the model itself. As these external workflows (aka 'Harness') become more important, I am also increasingly interested in agent systems.

The second layer is taking these tools into real domains and making them work end to end. This idea is not new. It was already important in the BERT era, and it is still important now. Beyond popular areas like coding and document understanding, I think many domains that depend on careful human judgment could benefit from LLM-based specialists. Malware and virus detection are good examples.

Some people see this direction as just engineering because it often starts with data, training, and systems. I am drawn to it because I believe that kind of engineering can carry real scientific novelty.

Sometimes the novelty lies in how you get data when data is scarce. Sometimes it lies in how you design synthetic data that teaches the right behavior. Sometimes it lies in how you change representations or architectures when the base model cannot capture a key dependency. Sometimes it lies in how a new industrial need becomes a new research question.

In the long run, I am optimistic about a system view of intelligence. Instead of relying only on one monolithic model, we may build many strong and efficient specialists, then let them collaborate. That kind of system could be easier to adapt, easier to maintain, and easier to inspect.

</div>
</details>

{% include sections/publications.md %}

{% include sections/honors.md %}

{% include sections/resources.html %}
