---
layout: page
permalink: /publications/
title: Publications
description: Papers on digital agents and dialogue systems, newest first.
nav: true
nav_order: 2
# Filter buttons. A paper appears under a topic when its bib entry lists that id in `topics`.
topics:
  - { id: agents, label: Agents }
  - { id: lang, label: NLP }
---

<!-- _pages/publications.md -->
<div class="work" data-filterable>
{% include topic_filter.html one="paper" many="papers" %}
{% bibliography -f papers --template paper %}
</div>
