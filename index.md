---
layout: homepage
---

<div class="band" markdown="1">
## News

<ul id="news-list">
  <li><strong class="news-date">[Nov. 2026]</strong><span class="news-text">New preprint on agentic reconstruction of avatars, <a href="https://miraymen.github.io/avataranyone/">AvatarAnyone</a>, is online!</span></li>
  <li><strong class="news-date">[Nov. 2026]</strong><span class="news-text"><a href="https://miraymen.github.io/gaspacho/">GASPACHO</a> accepted at 3DV 2027!</span></li>
  <li><strong class="news-date">[Sep. 2026]</strong><span class="news-text">Named a Top Reviewer at NeurIPS 2026.</span></li>
  <li><strong class="news-date">[Jul. 2026]</strong><span class="news-text">Named an <a href="https://eccv.ecva.net/Conferences/2026/ProgramCommittee#outstanding-reviewer">Outstanding Reviewer</a> at ECCV 2026!</span></li>
  <li><strong class="news-date">[Jul. 2026]</strong><span class="news-text">Selected for the Doctoral Consortium at ECCV 2026!</span></li>
  <li><strong class="news-date">[Jun. 2026]</strong><span class="news-text">Two papers, <a href="https://miraymen.github.io/ahoy/">AHOY!</a> and <a href="https://miraymen.github.io/raga/">RAGA</a>, accepted at ECCV 2026!</span></li>
  <li class="news-more"><strong class="news-date">[Nov. 2025]</strong><span class="news-text">I spent a wonderful summer interning at Snap Research in New York City.</span></li>
  <li class="news-more"><strong class="news-date">[Oct. 2025]</strong><span class="news-text">Named a Top Reviewer at NeurIPS 2025.</span></li>
  <li class="news-more"><strong class="news-date">[Jun. 2024]</strong><span class="news-text">I joined Huawei Noah's Ark Lab in London as a research intern.</span></li>
  <li class="news-more"><strong class="news-date">[Jun. 2024]</strong><span class="news-text">We organized the <a href="https://3dcompat-dataset.org/workshop/C3DV24/">Compositional 3D Vision Workshop</a> at CVPR 2024.</span></li>
  <li class="news-more"><strong class="news-date">[Mar. 2024]</strong><span class="news-text"><a href="https://arxiv.org/abs/2304.02061">Generating Continual Human Motion in Diverse 3D Scenes</a> was presented at 3DV 2024 in Davos.</span></li>
  <li class="news-more"><strong class="news-date">[Feb. 2024]</strong><span class="news-text">Website online!</span></li>
</ul>

<a href="#" id="news-toggle" role="button">Show more</a>

<style>
  #news-list .news-more { display: none; }
  #news-list.expanded .news-more { display: list-item; }
  /* dates in a fixed-width column, both brackets lined up; wrapped text hangs under the text, not the date */
  #news-list .news-date { float: left; width: 5.15em; margin-right: 0.6em; white-space: nowrap;
    text-align: justify; text-align-last: justify; font-variant-numeric: tabular-nums; }
  #news-list .news-text { display: flow-root; }
</style>
<script>
(function() {
  var toggle = document.getElementById("news-toggle");
  var list = document.getElementById("news-list");
  if (!toggle || !list) return;
  toggle.addEventListener("click", function(e) {
    e.preventDefault();
    var open = list.classList.toggle("expanded");
    toggle.textContent = open ? "Show less" : "Show more";
  });
})();
</script>
</div>

<div class="band">
{% include publications.md %}
</div>

<div class="band" markdown="1">
## Services

<h4 style="margin:0 10px 0;">Conference Reviewers</h4>

<ul style="margin:0 0 5px;">
  <li><a href="https://cvpr.thecvf.com/"><autocolor>IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) 2022–2027</autocolor></a></li>
  <li><a href="https://iccv.thecvf.com/"><autocolor>IEEE/CVF International Conference on Computer Vision (ICCV) 2021, 2023, 2025</autocolor></a></li>
  <li><a href="https://eccv.ecva.net/"><autocolor>European Conference on Computer Vision (ECCV) 2020, 2022, 2024, 2026</autocolor></a></li>
  <li><a href="https://3dvconf.github.io/"><autocolor>International Conference on 3D Vision (3DV) 2021, 2027</autocolor></a></li>
  <li><a href="https://neurips.cc/"><autocolor>Advances in Neural Information Processing Systems (NeurIPS) 2023, 2025, 2026</autocolor></a></li>
  <li><a href="https://iclr.cc/"><autocolor>International Conference on Learning Representations (ICLR) 2026, 2027</autocolor></a></li>
  <li><a href="https://icml.cc/"><autocolor>International Conference on Machine Learning (ICML) 2024, 2027</autocolor></a></li>
  <li><a href="https://aaai.org/"><autocolor>AAAI Conference on Artificial Intelligence (AAAI) 2025</autocolor></a></li>
  <li><a href="https://www.siggraph.org/"><autocolor>SIGGRAPH 2023</autocolor></a></li>
  <li><a href="https://www.eg.org/"><autocolor>Eurographics 2025</autocolor></a></li>
  <li><autocolor>Pacific Graphics 2020</autocolor></li>
</ul>

<h4 style="margin:0 10px 0;">Journal Reviewers</h4>
<ul style="margin:0 0 20px;">
  <li><a href="https://www.computer.org/csdl/journal/tp"><autocolor>IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)</autocolor></a></li>
  <li><a href="https://www.springer.com/journal/11263"><autocolor>International Journal of Computer Vision (IJCV)</autocolor></a></li>
  <li><a href="https://www.computer.org/csdl/journal/tg"><autocolor>IEEE Transactions on Visualization and Computer Graphics (TVCG)</autocolor></a></li>
</ul>

<h4 style="margin:0 10px 0;">Workshop Organization</h4>
<ul style="margin:0 0 20px;">
  <li><a href="https://3dcompat-dataset.org/workshop/C3DV24/"><autocolor>Compositional 3D Vision Workshop in conjunction with CVPR 2024</autocolor></a></li>
  <li><a href="https://virtualhumans.mpi-inf.mpg.de/3DPW_Challenge/"><autocolor>3D Poses in the Wild Workshop in conjunction with ECCV 2020</autocolor></a></li>
</ul>
</div>

<div class="band" markdown="1">
## Teaching

<h4 style="margin:0 10px 0;">Teaching Assistant</h4>
<ul style="margin:0 0 20px;">
  <li>Jul. 2023: <autocolor>Informatics 3, University of Tübingen</autocolor></li>
  <li>Mar. 2022: <a href="https://virtualhumans.mpi-inf.mpg.de/MML21//"><autocolor>Mathematics for Machine Learning, University of Tübingen</autocolor></a></li>
  <li>Mar. 2020: <a href="https://www.mop.uni-saarland.de/teaching.shtml"><autocolor>Machine Learning, Saarland University</autocolor></a></li>
</ul>

<h4 style="margin:0 10px 0;">Thesis Supervision</h4>
<ul style="margin:0 0 5px;">
  <li>Oct. 2026 – present: <autocolor>MEng thesis, Qichao Wang, Imperial College London</autocolor></li>
  <li>Oct. 2026 – present: <autocolor>MEng thesis, Josh Killa, Imperial College London</autocolor></li>
  <li>Dec. 2022 – May 2023: <autocolor>Bachelor thesis, Janik Jehkul, University of Tübingen</autocolor></li>
</ul>
</div>

<div class="band" markdown="1">
## Talks

- Oct. 2026 - Translational AI (STAI) Lab, Stanford University.
- May 2025 - BMVC Workshop on Virtual Humans, London.
- Jan. 2024 - CAIR Vision Group, KAUST.
- Aug. 2023 - Amazon Research, Tübingen.
</div>
