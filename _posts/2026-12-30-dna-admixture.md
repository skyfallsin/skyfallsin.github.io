---
layout: post
title: "What my DNA actually says"
date: 2026-12-30
published: false
description: "I ran my old 23andMe raw file through 27 public admixture calculators locally and built a small, self-contained page to read the result. The first of a few artifact-led posts."
note: >
  This is the first of what I'm calling artifact-led posts. Instead of writing
  about a thing, the post *is* the thing: a self-contained artifact I made, with
  a short note from me and an honest record of how it was built. This one is my
  own ancestry, pulled out of a 23andMe export I'd forgotten I had. Nothing was
  uploaded anywhere — the whole thing runs on my laptop and opens straight from
  a file.
artifact:
  kind: "generated analysis"
  summary: "A 23andMe v3 raw file read against 27 public admixture calculators, plus the paternal and maternal haplogroups, in one offline page."
  generated: 2026-12-30
  model: "pi coding agent (Claude Opus)"
  method: "Local maximum-likelihood fit of the raw genotypes to 27 public reference panels (stevenliuyi/admix), with Y-chromosome and mitochondrial haplogroups called straight from the markers. No genotype data left the machine; the page is static, has no JavaScript, and loads no remote assets."
  sources:
    - url: https://github.com/stevenliuyi/admix
      title: stevenliuyi/admix
      note: the GPL-3.0 calculators, run locally
---

I found an old 23andMe export on disk and got curious about what's actually in it — not the polished 23andMe dashboard, but the raw ~963,000 genotypes, read with open tools I could inspect.

So I ran it, locally, through 27 different public admixture calculators and pulled the paternal and maternal lineage markers out by hand. Then I built this page to read it. Tap any underlined term for a plain-English definition, watch the two lineage paths draw themselves, and open any calculator to see where they agree and disagree.

<p><a href="/artifacts/dna-admixture.html">Open the full breakdown →</a></p>

<iframe src="/artifacts/dna-admixture.html" title="My DNA ancestry breakdown" loading="lazy" style="width:100%;height:760px;border:1px solid rgba(128,128,128,0.35);border-radius:8px;background:Canvas"></iframe>

The short version: about two-thirds South Indian, with a smaller northern layer that's mostly ancient Iranian-plateau farmers and a thin, late steppe thread on top. The maternal line hugged the coast out of Africa and stayed; the paternal line looped up to the steppe before coming down. Two chromosomes, two very different trips.
