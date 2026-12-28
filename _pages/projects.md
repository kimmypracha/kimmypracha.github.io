---
layout: page
title: Projects
permalink: /projects/
description: I design AI that strengthens people’s own thinking. Pick a topic to see the matching projects.
nav: true
nav_order: 1
# Filter buttons. A project appears under a topic when its front matter lists that id in `topics`.
topics:
  - { id: learn, label: AI for learning }
  - { id: agents, label: Agents }
  - { id: lang, label: NLP }
  - { id: vision, label: Computer vision }
  - { id: data, label: Data and algorithms }
---

<!-- _pages/projects.md -->
{% assign sorted_projects = site.projects | sort: "importance" %}

<div class="work" data-filterable>
{% include topic_filter.html one="project" many="projects" %}
<div class="work-grid">
{%- for project in sorted_projects -%}{% include projects.html %}{%- endfor -%}
</div>
</div>
