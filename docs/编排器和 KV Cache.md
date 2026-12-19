---
catalog: []
date: '2026-12-14 08:00:00'
type: ''
slug: '222'
title: 编排器和 KV Cache
status: Draft
urlname: 436e9dc9-c245-80c1-bf14-f614209362d9
updated: '2026-12-14 13:56:00'
---

Prefill : **一次性**生成 QKV，因为输入的时候所有文字已经固定所以可以并行的处理


Decode : 只能够按顺序串行生成 QKV，一个 token 接着一个

