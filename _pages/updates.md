---
layout: page
title: Updates
permalink: /updates/
description: What I’ve been up to, newest first.
nav: true
nav_order: 3
# Filter buttons. An item in _news appears under a topic when its front matter lists that id in `topics`.
topics:
  - { id: research, label: Research }
  - { id: work, label: Work and teaching }
  - { id: study, label: Study }
---

<!-- _pages/updates.md -->
{% assign updates = site.news | where_exp: "item", "item.hide_from_updates != true" | sort: "date" | reverse %}
{% assign years = updates | group_by_exp: "item", "item.date | date: '%Y'" %}
<div class="work" data-filterable>
{% include topic_filter.html one="update" many="updates" %}
{%- for year in years %}
<section class="updates-year" data-filter-section>
<h2>{{ year.name }}</h2>
<div>
{%- for item in year.items %}
<div class="update" data-topics="{{ item.topics | join: ' ' }}">
<time datetime="{{ item.date | date: '%Y-%m-%d' }}">{{ item.date | date: "%B %-d" }}</time>
<p>{% if item.inline %}{{ item.content | remove: '<p>' | remove: '</p>' | strip | emojify }}{% else %}<a href="{{ item.url | relative_url }}">{{ item.title }}</a>{% endif %}</p>
</div>
{%- endfor %}
</div>
</section>
{%- endfor %}
</div>
